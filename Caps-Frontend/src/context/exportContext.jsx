import { createContext, useRef } from "react";

export const ExportContext = createContext(null);

export function ExportProvider({ children }) {
  const handleExportFunctionRef = useRef(null);

  return (
    <ExportContext.Provider alue={{ handleExportFunctionRef }}>
      {children}
    </ExportContext.Provider>
  );
}
