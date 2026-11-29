import assert from 'node:assert/strict';
import {
  addSkillTag,
  areCommentsValid,
  characterCount,
  clearFileInput,
  handleSkillEnter,
  isEightDigitId,
  isEmail,
  isTenDigitId,
  isValidBio,
  photoFileError,
  registrationStepValid,
  toggleSelection,
} from '../src/formUtils.js';

assert.deepEqual(characterCount('x'.repeat(200)), { count: 200, over: 0, progress: 100, tone: 'warning' });
assert.deepEqual(characterCount('x'.repeat(201)), { count: 201, over: 1, progress: 100, tone: 'danger' });
assert.equal(isEmail('not-an-email'), false);

assert.deepEqual(toggleSelection([], 'React'), ['React']);
assert.deepEqual(toggleSelection(['React'], 'React'), []);

assert.equal(isEightDigitId('1234567'), false);
assert.equal(isEightDigitId('12345678'), true);
assert.equal(isEightDigitId('123456789'), false);
assert.equal(areCommentsValid('x'.repeat(300)), true);
assert.equal(areCommentsValid('x'.repeat(301)), false);

const identity = { name: 'Ruziboy', email: 'ruziboy@example.edu' };
const account = { username: 'ruziboy_13', password: '12345678', confirm: '12345678' };
assert.equal(registrationStepValid(0, identity, account, 'Student'), true);
assert.equal(registrationStepValid(0, { ...identity, email: 'wrong' }, account, 'Student'), false);
assert.equal(registrationStepValid(1, identity, account, 'Student'), true);
assert.equal(registrationStepValid(1, identity, { ...account, confirm: 'different' }, 'Student'), false);
assert.equal(registrationStepValid(2, identity, account, 'Student'), true);
assert.equal(registrationStepValid(2, identity, account, 'Administrator'), false);

assert.equal(isTenDigitId('123456789'), false);
assert.equal(isTenDigitId('1234567890'), true);
assert.equal(isTenDigitId('12345678901'), false);
assert.equal(isValidBio('x'.repeat(199)), true);
assert.equal(isValidBio('x'.repeat(200)), false);

assert.equal(photoFileError({ type: 'text/plain', size: 100 }), 'Choose a JPG, PNG, or WebP image.');
assert.equal(photoFileError({ type: 'image/png', size: 5 * 1024 * 1024 }), '');
assert.equal(photoFileError({ type: 'image/png', size: 5 * 1024 * 1024 + 1 }), 'Photo must be 5 MB or smaller.');

assert.deepEqual(addSkillTag([], '  React  '), { items: ['React'], error: '' });
assert.equal(addSkillTag(['React'], ' react ').error, 'That skill is already on your list.');
assert.equal(addSkillTag(['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'], 'i').error, 'You can add up to 8 skills.');

let enterCount = 0;
let enterPrevented = false;
assert.equal(handleSkillEnter({ key: 'Enter', preventDefault() { enterPrevented = true; } }, () => { enterCount += 1; }), true);
assert.equal(enterCount, 1);
assert.equal(enterPrevented, true);
assert.equal(handleSkillEnter({ key: 'Enter', nativeEvent: { isComposing: true }, preventDefault() {} }, () => { enterCount += 1; }), false);
assert.equal(enterCount, 1);
const fileInput = { value: 'selected-file.jpg' };
clearFileInput(fileInput);
assert.equal(fileInput.value, '');

console.log('Boundary checks passed: counters, contact email, skills, feedback IDs/comments, registration steps, profile IDs/bio/photos, skill entry.');
