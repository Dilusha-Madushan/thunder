// Copyright (c) 2026, Choreo Labs LLC. (https://choreolabs.com).
//
// Choreo Labs licenses this file to you under the Apache License,
// Version 2.0 (the "License"); you may not use this file except
// in compliance with the License.
// You may obtain a copy of the License at
//
// http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing,
// software distributed under the License is distributed on an
// "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
// KIND, either express or implied. See the License for the
// specific language governing permissions and limitations
// under the License.

package log

const (
	// LoggerKeyComponentName is the key used to identify the component name in the logger.
	LoggerKeyComponentName = "component"
	// LoggerKeyExecutorName is the key used to identify the executor ID in the logger.
	LoggerKeyExecutorName = "executorName"
	// LoggerKeyExecutionID is the key used to identify the flow execution ID in the logger.
	LoggerKeyExecutionID = "executionID"
	// LoggerKeyNodeID is the key used to identify the node ID in the logger.
	LoggerKeyNodeID = "nodeID"
	// LoggerKeyIDPID is the key used to identify the identity provider ID in the logger.
	LoggerKeyIDPID = "idpID"
	// LoggerKeyTraceID is the key used to identify the trace ID (correlation ID) in the logger.
	LoggerKeyTraceID = "trace_id"
	// LoggerKeyUserID is the key used to identify the user ID in the logger.
	LoggerKeyUserID = "userID"
	// LoggerKeyEntityID is the key used to identify the ID of an entity of any category in the logger.
	LoggerKeyEntityID = "entityID"
)
