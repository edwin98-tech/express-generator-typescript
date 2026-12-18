import { before } from 'node:test';
import supertest, { type Test } from 'supertest';
import type TestAgent from 'supertest/lib/agent.js';

import MockOrm from '#src/repos/MockOrm.ts';
import app from '#src/server.ts';

// ========================================================================= //
//                                   EXEC                                    //
// ========================================================================= //

const agent: TestAgent<Test> = supertest.agent(app);

before(async () => {
  await MockOrm.cleanDb();
});

// ========================================================================= //
//                                  EXPORT                                   //
// ========================================================================= //

export { agent };
