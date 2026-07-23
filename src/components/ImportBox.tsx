type ImportBoxProps = {
  whatsAppText: string;
  setWhatsAppText: (value: string) => void;
  importWhatsAppList: () => void;
};

function ImportBox({
  whatsAppText,
  setWhatsAppText,
  importWhatsAppList,
}: ImportBoxProps) {
  return (
    <>
      <h2>📋 Importar lista de WhatsApp</h2>

      <textarea
        value={whatsAppText}
        onChange={(e) => setWhatsAppText(e.target.value)}
        placeholder="Pega aquí la lista..."
        rows={10}
        style={{
          width: "100%",
          padding: "10px",
          fontSize: "16px",
        }}
      />

      <br />
      <br />

      <button
        onClick={importWhatsAppList}
        style={{
          padding: "12px 24px",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        📥 Importar Lista
      </button>
    </>
  );
}

export default ImportBox;