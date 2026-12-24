// src/composables/useTableExport.ts
import { useNotify } from 'src/utils/notify/notify';
import { STRINGS } from 'src/utils/strings';
import * as XLSX from 'xlsx';

type ExportRow = Record<string, unknown>;

export interface ExportColumn {
  name?: string;
  label?: string;
  field?: string;
  format?: (value: unknown, row: ExportRow) => unknown;
  visible?: boolean;
}

export interface ExportResult {
  success: boolean;
  filename?: string;
  error?: string;
}

const getField = (col: ExportColumn): string | undefined =>
  typeof col.field === 'string' && col.field !== '' ? col.field : undefined;

const getLabel = (col: ExportColumn): string => col.label || getField(col) || col.name || '';

export function useTableExport() {
  const { notify_success, notify_error } = useNotify();

  /* ================================================ */
  /* ==== Exportar a Excel (.xlsx) ==== */
  /* ================================================ */
  const exportToExcel = async (
    data: ExportRow[],
    columns: ExportColumn[],
    filename = 'export',
  ): Promise<ExportResult> => {
    try {
      // 1. Preparar datos: solo las columnas visibles
      const exportData = data.map((row) => {
        const exportRow: ExportRow = {};
        columns
          .filter((col) => getField(col) && col.visible !== false)
          .forEach((col) => {
            const field = getField(col);
            if (!field) return;
            let value = row[field];
            // Aplicar formato si existe
            if (col.format && typeof col.format === 'function') {
              value = col.format(value, row);
            }
            exportRow[getLabel(col)] = value;
          });
        return exportRow;
      });

      // 2. Crear worksheet
      const worksheet = XLSX.utils.json_to_sheet(exportData);

      // 3. Ajustar ancho de columnas (opcional)
      const colWidths = columns
        .filter((col) => col.visible !== false)
        .map((col) => ({
          wch: Math.max(getLabel(col).length, 15),
        }));
      worksheet['!cols'] = colWidths;

      // 4. Crear workbook y descargar
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Datos');
      XLSX.writeFile(workbook, `${filename}.xlsx`);
      return { success: true, filename: `${filename}.xlsx` };
    } catch (error) {
      console.error('❌ Error exportando a Excel:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : String(error),
      };
    }
  };

  /* ================================================ */
  /* ==== Exportar a CSV (más simple, nativo) ==== */
  /* ================================================ */
  const exportToCSV = (data: ExportRow[], columns: ExportColumn[], filename = 'export'): boolean => {
    try {
      // Preparar headers
      const headers = columns
        .filter((col) => getField(col) && col.visible !== false)
        .map((col) => getLabel(col));

      // Preparar filas
      const rows = data.map((row) => {
        return columns
          .filter((col) => getField(col) && col.visible !== false)
          .map((col) => {
            const field = getField(col);
            if (!field) return '';
            let value = row[field];
            if (col.format && typeof col.format === 'function') {
              value = col.format(value, row);
            }
            // Escapar comas y saltos de línea para CSV
            return `"${String(value).replace(/"/g, '""')}"`;
          })
          .join(',');
      });

      // Unir todo
      const csvContent = [headers.join(','), ...rows].join('\n');

      // Descargar
      const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `${filename}.csv`;
      link.click();

      notify_success(STRINGS.exportSuccess || 'Exportación exitosa');
      return true;
    } catch (error) {
      console.error('❌ Error exportando a CSV:', error);
      notify_error(STRINGS.exportError || 'Error al exportar');
      return false;
    }
  };

  /* ================================================ */
  /* ==== Exportar a PDF ==== */
  /* ================================================ */
  const exportToPDF = async (
    data: ExportRow[],
    columns: ExportColumn[],
    filename = 'export',
    title = 'Reporte',
  ): Promise<boolean> => {
    try {
      // 🔥 IMPORTACIÓN CORRECTA para jspdf-autotable
      const jsPDFModule = await import('jspdf');
      const jsPDF = jsPDFModule.jsPDF || jsPDFModule.default;

      // 🔥 Importar y REGISTRAR el plugin autoTable
      const autoTableModule = await import('jspdf-autotable');
      const autoTable = (autoTableModule.default || autoTableModule) as unknown as (
        doc: unknown,
      ) => void;

      // 🔥 Registrar el plugin en jsPDF (CRUCIAL)
      autoTable(jsPDF);

      const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });

      // Título
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text(title, 14, 20);

      // Preparar columnas y datos para autoTable
      const tableColumns = columns
        .filter((col) => getField(col) && col.visible !== false)
        .map((col) => ({
          header: getLabel(col),
          dataKey: getField(col) ?? '',
        }));

      const tableRows = data.map((row) => {
        const rowData: ExportRow = {};
        columns
          .filter((col) => getField(col) && col.visible !== false)
          .forEach((col) => {
            const field = getField(col);
            if (!field) return;
            let value = row[field];
            if (col.format && typeof col.format === 'function') {
              value = col.format(value, row);
            }
            rowData[field] = value;
          });
        return rowData;
      });

      // 🔥 Generar tabla con autoTable (sintaxis correcta)
      (doc as unknown as { autoTable: (options: Record<string, unknown>) => void }).autoTable({
        columns: tableColumns,
        body: tableRows,
        startY: 30,
        styles: {
          fontSize: 8,
          cellPadding: 2,
          overflow: 'linebreak',
        },
        headStyles: {
          fillColor: [76, 175, 80], // Verde Quasar
          textColor: 255,
          fontStyle: 'bold',
        },
        alternateRowStyles: {
          fillColor: [245, 245, 245],
        },
        columnStyles: {
          0: { cellWidth: 'auto' }, // Primera columna auto-ajustable
        },
      });

      // Descargar
      doc.save(`${filename}.pdf`);

      notify_success(STRINGS.exportSuccess || 'Exportación exitosa');
      return true;
    } catch (error) {
      console.error('❌ Error exportando a PDF:', error);
      notify_error(STRINGS.exportError || 'Error al exportar a PDF');
      return false;
    }
  };

  return {
    exportToExcel,
    exportToCSV,
    exportToPDF,
  };
}
