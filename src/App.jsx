import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './components/Home';
import WorkInProgress from './components/WorkInProgress';
import Task1_Batching from './tasks/Task1_Batching';
import Task2_Immutable from './tasks/Task2_Immutable';
import Task3_MultiInput from './tasks/Task3_MultiInput';
import Task4_Validation from './tasks/Task4_Validation';
import Task5_Conditional from './tasks/Task5_Conditional';
import Task6_CorrectIncrement from './tasks/Task6_CorrectIncrement';
import Task7_Toggle from './tasks/Task7_Toggle';
import Task8_ArrayAdd from './tasks/Task8_ArrayAdd';
import Task9_BatchingCompare from './tasks/Task9_BatchingCompare';
import Task10_SubmitCount from './tasks/Task10_SubmitCount';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        {/* We will replace these with actual components as we build them */}
        <Route path="task-1" element={<Task1_Batching />} />
        <Route path="task-2" element={<Task2_Immutable />} />
        <Route path="task-3" element={<Task3_MultiInput />} />
        <Route path="task-4" element={<Task4_Validation />} />
        <Route path="task-5" element={<Task5_Conditional />} />
        <Route path="task-6" element={<Task6_CorrectIncrement />} />
        <Route path="task-7" element={<Task7_Toggle />} />
        <Route path="task-8" element={<Task8_ArrayAdd />} />
        <Route path="task-9" element={<Task9_BatchingCompare />} />
        <Route path="task-10" element={<Task10_SubmitCount />} />
      </Route>
    </Routes>
  );
}
