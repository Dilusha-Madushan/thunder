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

/** The color a gateway is marked with, for dark and light color schemes. */
export interface GatewayColor {
  dark: string;
  light: string;
}

/**
 * The colors gateways are marked with, by their place in the pipeline, repeating after the last.
 * The light colors are darker, so a gateway's name reads on a light background too.
 */
export const GATEWAY_COLORS: readonly GatewayColor[] = [
  {dark: '#5CD1FF', light: '#0369A1'},
  {dark: '#FF8FC7', light: '#BE185D'},
  {dark: '#B79CFF', light: '#6D28D9'},
  {dark: '#6EE7A8', light: '#047857'},
];

/** The color of the gateway at a place in the pipeline. */
export function gatewayColor(index: number): GatewayColor {
  return GATEWAY_COLORS[((index % GATEWAY_COLORS.length) + GATEWAY_COLORS.length) % GATEWAY_COLORS.length];
}
