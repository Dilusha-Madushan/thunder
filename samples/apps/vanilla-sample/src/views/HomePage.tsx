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

'use client';

import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import Layout from '../components/Layout';
import useAuth from '../hooks/useAuth';

const HomePage = () => {
    // The raw assertion never reaches the browser, only its decoded (non-secret) claims, via
    // GET /api/session. See src/lib/server/jwt.ts.
    const { assertion } = useAuth();

    return (
        <Layout>
            <Box className="home-container">
                {assertion ? (
                    <Box className="token-container">
                        <Typography variant='h5' sx={{ mb: 3 }}>Decoded Assertion:</Typography>
                        <Box className="decoded-token-container">
                            <Box className="decoded-token-section">
                                <Typography variant='h6' sx={{ mt: 3, mb: 1 }}>Header:</Typography>
                                <pre className="decoded-token">
                                    {JSON.stringify(assertion.header, null, 2)}
                                </pre>
                                <Typography variant='h6' sx={{ mt: 3, mb: 1 }}>Payload:</Typography>
                                <pre className="decoded-token">
                                    {JSON.stringify(assertion.payload, null, 2)}
                                </pre>
                            </Box>
                            <Box className="decoded-token-section" sx={{ mb: 6 }}>
                                <Typography variant='h6' sx={{ mt: 3, mb: 1 }}>Signature:</Typography>
                                <pre className="decoded-token">
                                    <code>{assertion.signature}</code>
                                </pre>
                            </Box>
                        </Box>
                        <Divider sx={{ my: 4 }} />
                        <Typography variant="body2" sx={{ color: "text.secondary" }}>
                            The signed assertion itself stays server-side in an httpOnly cookie.
                            Only these decoded claims are sent to the browser.
                        </Typography>
                    </Box>
                ) : (
                    <Typography>No auth assertion available. Please log in.</Typography>
                )}
            </Box>
        </Layout>
    );
};

export default HomePage;
