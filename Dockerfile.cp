# Copyright (c) 2026, Choreo Labs LLC. (https://choreolabs.com).
#
# Choreo Labs licenses this file to you under the Apache License,
# Version 2.0 (the "License"); you may not use this file except
# in compliance with the License.
# You may obtain a copy of the License at
#
# http://www.apache.org/licenses/LICENSE-2.0
#
# Unless required by applicable law or agreed to in writing,
# software distributed under the License is distributed on an
# "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
# KIND, either express or implied. See the License for the
# specific language governing permissions and limitations
# under the License.

# Control Plane Docker Image
# Built from source for `make docker-build-cp*`. The release pipeline uses
# .github/docker/Dockerfile.release.cp. Keep the runtime stages in sync, and with ./Dockerfile
# (the Data Plane image).
# Build stage - compile the Control Plane binary and build the frontend for the target architecture
FROM golang:1.27-alpine3.23 AS builder

# Install build dependencies including Node.js and npm
RUN apk add --no-cache git make bash sqlite openssl zip nodejs npm curl python3 g++ build-base sqlite-dev

# Set environment variables for CI build
ENV CI=true

# Set the working directory
WORKDIR /app

# Copy the entire source code
COPY . .

# Modify the hostname in the deployment configuration
RUN sed -i 's/hostname: "localhost"/hostname: "0.0.0.0"/' backend/cmd/cpserver/deployment.yaml && \
    sed -i '/hostname: "0.0.0.0"/a\  public_url: "https://localhost:8095"' backend/cmd/cpserver/deployment.yaml

# Security material (TLS/JWT/AES keys) is not baked into the image; the setup step generates it per deployment.

# Build the frontend and the Control Plane for the target architecture
ARG TARGETARCH
RUN ./build.sh build_frontend && \
    if [ "$TARGETARCH" = "amd64" ]; then \
        ./build.sh build_cp_backend linux amd64; \
    else \
        ./build.sh build_cp_backend linux arm64; \
    fi

# List the contents of the dist directory to verify zip output
RUN ls -l /app/target/dist/

# Runtime stage
FROM alpine:3.23

# Install required packages
RUN apk add --no-cache \
    ca-certificates \
    lsof \
    sqlite \
    bash \
    curl \
    openssl \
    unzip

# Create user and group
RUN addgroup -S choreo-iam -g 10001 && adduser -S choreo-iam -u 10001 -G choreo-iam

# Create application directory
WORKDIR /opt/choreo-iam-cp

# Copy and extract the package from builder stage
# TARGETARCH is automatically set by Docker during multi-arch builds
ARG TARGETARCH
COPY --from=builder /app/target/dist/ /tmp/dist/
RUN cd /tmp/dist && \
    if [ "$TARGETARCH" = "amd64" ]; then \
        find . -name "choreo-iam-cp-*-linux-x64.zip" | xargs -I{} cp {} /tmp/ ; \
    else \
        find . -name "choreo-iam-cp-*-linux-arm64.zip" | xargs -I{} cp {} /tmp/ ; \
    fi && \
    cd /tmp && \
    unzip choreo-iam-cp-*.zip && \
    cp -r choreo-iam-cp-*/* /opt/choreo-iam-cp/ && \
    rm -rf /tmp/choreo-iam-cp-* /tmp/dist

# Set ownership and permissions
RUN chown -R choreo-iam:choreo-iam /opt/choreo-iam-cp && \
    chmod +x choreo-iam-cp start-cp.sh setup-cp.sh scripts/init_script.sh

# Expose the default port
EXPOSE 8095

# Switch to user
USER choreo-iam

# Set environment variables
ENV BACKEND_PORT=8095

# Start the application
CMD ["./start-cp.sh"]
