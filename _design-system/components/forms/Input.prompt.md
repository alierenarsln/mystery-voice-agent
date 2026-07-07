**Input** — single-line text field with optional `label`, `hint`, `error`, and leading/trailing icon slots. Focus ring uses the brand `--ring`.

```jsx
<Input label="Hedef numara" placeholder="+90 ..." leadingIcon={<Icon name="phone" size={16} />} />
<Input label="E-posta" error="Geçerli bir e-posta girin" />
```

Set `error` to show the invalid state and message. Sizes: `sm | md | lg`.
