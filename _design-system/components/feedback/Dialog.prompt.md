**Dialog** — centered modal for confirmations and short forms (e.g. "Aramayı zamanla", "Senaryoyu sil"). Closes on overlay click or Escape.

```jsx
<Dialog open={open} onClose={close} title="Senaryoyu sil"
  description="Bu işlem geri alınamaz."
  footer={<><Button variant="outline" onClick={close}>Vazgeç</Button><Button variant="destructive">Sil</Button></>}>
  "Karşılama testi" senaryosu kalıcı olarak silinecek.
</Dialog>
```
