export function fieldProps(id: string, error?: string) {
  return {
    id,
    className: error ? 'form-field__control form-field__control--invalid' : 'form-field__control',
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? `${id}-error` : undefined,
  };
}
