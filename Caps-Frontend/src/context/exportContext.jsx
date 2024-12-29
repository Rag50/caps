import { createContext, useState } from "react";

export const ExportContext = createContext(null);

export function ExportProvider({ children }) {
  const [handleExportFunction, setHandleExportFunction] = useState(null);

  return (
    <ExportContext.Provider value={{ handleExportFunction, setHandleExportFunction }}>
      {children}
    </ExportContext.Provider>
  );
}