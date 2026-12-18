// ========================================================================= //
//                                onInit Tests                                //
// ========================================================================= //

const assert = require('assert');
const strict = require('assert/strict');
const onInit = require('./onInit');

describe('onInit', () => {
  describe('onInit function', () => {
    it('should wrap a synchronous callback', (done) => {
      let executed = false;
      onInit((cb) => {
        cb(() => {
          assert.ok(executed, 'Callback should have been called');
          assert.strictEqual(cb.name, 'wrappedCallback', 'Callback should have a name');
          done();
        });
      }, 'wrappedCallback');
    });

    it('should wrap an asynchronous callback', (done) => {
      let executed = false;
      onInit((cb) => {
        cb(() => {
          assert.ok(executed, 'Callback should have been called');
          assert.strictEqual(cb.name, 'wrappedCallback', 'Callback should have a name');
          done();
        });
      }, 'wrappedCallback').then(() => {
        executed = true;
      });
    });

    it('should wrap a callback without a name', (done) => {
      onInit((cb) => {
        cb(() => {
          assert.strictEqual(cb.name, undefined, 'Callback should not have a name');
          done();
        });
      });
    });

    it('should handle callback errors', (done) => {
      onInit((cb) => {
        cb(() => {
          throw new Error('Test error');
        });
      }).catch((err) => {
        assert.strictEqual(err.message, 'Test error', 'Error should be thrown and re-thrown');
        assert.strictEqual(cb.name, 'errorCallback', 'Callback should have a name');
        done();
      });
    });

    it('should be async-friendly', (done) => {
      let resolved = false;
      onInit((cb) => {
        cb(new Promise((resolve) => {
          resolved = true;
          resolve();
        }));
      }).then(() => {
        assert.ok(resolved, 'Callback promise should be resolved');
        assert.strictEqual(cb.name, 'asyncCallback', 'Callback should have a name');
        done();
      }).catch(done.reject);
    });
  });

  describe('onInit.skip', () => {
    it('should return a noop async function', (done) => {
      assert.strictEqual(typeof onInit.skip, 'function', 'skip should be a function');
      assert.strictEqual(onInit.skip.length, 2, 'skip should accept 2 arguments');

      let called = false;
      onInit.skip((cb) => {
        called = true;
        cb(() => {
          assert.strictEqual(called, false, 'Callback should not be called');
          assert.strictEqual(cb.name, undefined, 'Callback should not have a name');
          done();
        });
      });
    });
  });
});
