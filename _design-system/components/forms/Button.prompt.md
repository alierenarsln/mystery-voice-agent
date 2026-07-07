**Button** — the primary action control; use `primary` for the single main action per view, `outline`/`secondary` for supporting actions, `ghost` for toolbar/inline actions, `destructive` for irreversible actions.

```jsx
<Button variant="primary" size="md" onClick={run}>Aramayı başlat</Button>
<Button variant="outline" leadingIcon={<Icon name="download" />}>Dışa aktar</Button>
<Button variant="destructive" size="sm">Sil</Button>
```

Variants: `primary | secondary | outline | ghost | destructive | link`. Sizes: `sm | md | lg | icon`. Use `loading` to show a spinner; `leadingIcon`/`trailingIcon` accept any icon node.
