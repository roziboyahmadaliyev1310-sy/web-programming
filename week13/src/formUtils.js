export function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function firstInvalid(formRef, selector = '[aria-invalid="true"]') {
  window.requestAnimationFrame(() => formRef.current?.querySelector(selector)?.focus());
}

export function initials(name) {
  const words = name.trim().split(/\s+/).filter(Boolean);
  return words.length ? words.slice(0, 2).map(word => word[0].toUpperCase()).join('') : 'YR';
}

export function characterCount(text, limit = 200) {
  const count = text.length;
  return {
    count,
    over: Math.max(0, count - limit),
    progress: Math.min(count / limit * 100, 100),
    tone: count > limit ? 'danger' : count >= limit - 20 ? 'warning' : 'good',
  };
}

export function toggleSelection(items, value) {
  return items.includes(value) ? items.filter(item => item !== value) : [...items, value];
}

export function isEightDigitId(value) { return /^\d{8}$/.test(value); }
export function isTenDigitId(value) { return /^\d{10}$/.test(value); }
export function isValidBio(value) { return Boolean(value.trim()) && value.length < 200; }
export function areCommentsValid(value) { return value.length <= 300; }
export function isValidUsername(value) { return /^[A-Za-z0-9_]{3,20}$/.test(value); }
export function isValidPassword(value) { return value.length >= 8; }

export function registrationStepValid(step, identity, account, role) {
  if (step === 0) return Boolean(identity.name.trim()) && isEmail(identity.email);
  if (step === 1) return isValidUsername(account.username) && isValidPassword(account.password) && account.password === account.confirm;
  return step === 2 && ['Student', 'Teaching Assistant'].includes(role);
}

export function photoFileError(file) {
  if (!file) return 'Choose a JPG, PNG, or WebP photo up to 5 MB.';
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) return 'Choose a JPG, PNG, or WebP image.';
  if (file.size > 5 * 1024 * 1024) return 'Photo must be 5 MB or smaller.';
  return '';
}

export function addSkillTag(items, rawValue) {
  const value = rawValue.trim();
  if (!value) return { items, error: 'Type a skill name first.' };
  if (items.some(item => item.toLocaleLowerCase() === value.toLocaleLowerCase())) return { items, error: 'That skill is already on your list.' };
  if (items.length >= 8) return { items, error: 'You can add up to 8 skills.' };
  return { items: [...items, value], error: '' };
}

export function handleSkillEnter(event, addSkill) {
  if (event.key !== 'Enter') return false;
  const nativeEvent = event.nativeEvent || event;
  if (nativeEvent.isComposing || nativeEvent.keyCode === 229) return false;
  event.preventDefault();
  addSkill();
  return true;
}

export function clearFileInput(input) {
  if (input) input.value = '';
}
