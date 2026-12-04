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

import Editor from '@monaco-editor/react';
import {Box, useColorScheme} from '@wso2/oxygen-ui';
import type {JSX} from 'react';

export interface SchemaJsonEditorProps {
  /** The schema as JSON text. */
  value: string;
  /** Called with the new text on every edit. */
  onChange: (value: string) => void;
  /** Marks the editor as holding text that is not a schema the form can save. */
  invalid?: boolean;
  readOnly?: boolean;
  /** The accessible name of the editor. */
  ariaLabel?: string;
}

/**
 * Edits an authorization details type's JSON Schema as text. The form parses the text and reports
 * what is wrong with it, so this component only shows and edits it.
 */
export default function SchemaJsonEditor({
  value,
  onChange,
  invalid = false,
  readOnly = false,
  ariaLabel = undefined,
}: SchemaJsonEditorProps): JSX.Element {
  const {mode, systemMode} = useColorScheme();
  const colorMode = (mode === 'system' ? systemMode : mode) === 'dark' ? 'dark' : 'light';

  return (
    <Box
      sx={{
        height: 480,
        border: '1px solid',
        borderColor: invalid ? 'error.main' : 'divider',
        borderRadius: 1,
        overflow: 'hidden',
      }}
    >
      <Editor
        height="100%"
        language="json"
        theme={colorMode === 'dark' ? 'vs-dark' : 'vs'}
        value={value}
        onChange={(text) => onChange(text ?? '')}
        options={{
          readOnly,
          ariaLabel,
          minimap: {enabled: false},
          scrollBeyondLastLine: false,
          automaticLayout: true,
          fontSize: 12,
          tabSize: 2,
          wordWrap: 'on',
        }}
      />
    </Box>
  );
}
