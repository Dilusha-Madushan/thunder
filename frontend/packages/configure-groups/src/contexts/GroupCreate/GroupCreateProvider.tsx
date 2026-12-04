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

import type {PropsWithChildren} from 'react';
import {useState, useMemo, useCallback} from 'react';
import GroupCreateContext, {type GroupCreateContextType} from './GroupCreateContext';
import {GroupCreateFlowStep} from '../../models/group-create-flow';

/**
 * Initial state values for group creation.
 *
 * @internal
 */
const INITIAL_STATE = {
  currentStep: GroupCreateFlowStep.ORGANIZATION_UNIT as GroupCreateFlowStep,
  name: '',
  description: '',
  ouId: '',
  error: null as string | null,
};

/**
 * React context provider component that provides group creation state
 * to all child components in the wizard flow.
 *
 * @public
 */
export default function GroupCreateProvider({children}: PropsWithChildren) {
  const [currentStep, setCurrentStep] = useState<GroupCreateFlowStep>(INITIAL_STATE.currentStep);
  const [name, setName] = useState<string>(INITIAL_STATE.name);
  const [description, setDescription] = useState<string>(INITIAL_STATE.description);
  const [ouId, setOuId] = useState<string>(INITIAL_STATE.ouId);
  const [error, setError] = useState<string | null>(INITIAL_STATE.error);

  // A create failure goes stale the moment any wizard input changes, so any edit clears it.
  // currentStep is deliberately excluded: stepping back and forth is navigation, not a field edit.
  // Adjusted during render (React's documented pattern for state that must stay in sync with
  // another value) rather than in an effect, since a useEffect here would run a fully committed
  // render with the stale error still visible before clearing it a tick later.
  const formFingerprint = JSON.stringify([name, description, ouId]);
  const [prevFormFingerprint, setPrevFormFingerprint] = useState(formFingerprint);

  if (formFingerprint !== prevFormFingerprint) {
    setPrevFormFingerprint(formFingerprint);
    setError(null);
  }

  const reset = useCallback((): void => {
    setCurrentStep(INITIAL_STATE.currentStep);
    setName(INITIAL_STATE.name);
    setDescription(INITIAL_STATE.description);
    setOuId(INITIAL_STATE.ouId);
    setError(INITIAL_STATE.error);
  }, []);

  const contextValue: GroupCreateContextType = useMemo(
    () => ({
      currentStep,
      setCurrentStep,
      name,
      setName,
      description,
      setDescription,
      ouId,
      setOuId,
      error,
      setError,
      reset,
    }),
    [currentStep, name, description, ouId, error, reset],
  );

  return <GroupCreateContext.Provider value={contextValue}>{children}</GroupCreateContext.Provider>;
}
