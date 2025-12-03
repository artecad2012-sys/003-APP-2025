import { GoogleGenAI, Type } from "@google/genai";

const apiKey = process.env.API_KEY || ''; 
const ai = new GoogleGenAI({ apiKey });

export const analyzeRepairIssue = async (deviceModel: string, problemDescription: string) => {
  try {
    const model = 'gemini-2.5-flash';
    const prompt = `
      Actúa como un técnico experto en reparación de móviles.
      Dispositivo: ${deviceModel}
      Problema reportado: ${problemDescription}
      
      Analiza el problema y proporciona:
      1. Un diagnóstico técnico probable.
      2. Una lista de acciones recomendadas para reparar.
      3. Una estimación de tiempo (en horas).
      
      Responde en JSON.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            diagnosis: { type: Type.STRING },
            recommendedActions: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            estimatedTimeHours: { type: Type.NUMBER }
          }
        }
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Error calling Gemini:", error);
    return null;
  }
};

export const generateWhatsAppMessage = async (customerName: string, device: string, status: string, total: number, currency: string) => {
  try {
    const model = 'gemini-2.5-flash';
    const prompt = `
      Genera un mensaje corto, profesional y amable para enviar por WhatsApp a un cliente.
      Cliente: ${customerName}
      Dispositivo: ${device}
      Estado: ${status}
      Total a pagar: ${total} ${currency}
      
      El mensaje debe informar al cliente sobre el estado de su reparación. No uses hashtags.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Error generating message:", error);
    return "Hola, te contactamos sobre la reparación de tu dispositivo. Por favor contáctanos para más detalles.";
  }
};

export const generateBusinessReport = async (orders: any[], period: string) => {
  try {
    const model = 'gemini-3-pro-preview';
    const simpleOrders = orders.map(o => ({
      device: o.device.model,
      problem: o.problemDescription,
      cost: o.finalCost || o.estimatedCost,
      status: o.status,
      date: o.date
    }));

    const prompt = `
      Actúa como un consultor de negocios experto para un centro de reparación de tecnología.
      Analiza los siguientes datos de órdenes de trabajo del periodo: ${period}.
      
      Datos de órdenes: ${JSON.stringify(simpleOrders)}
      
      Genera un reporte estratégico en formato Markdown que incluya:
      1. 📊 **Resumen Ejecutivo**: Ingresos totales, ticket promedio y tasa de éxito.
      2. 📱 **Tendencias de Reparación**: Dispositivos más comunes y fallas frecuentes.
      3. 💡 **Oportunidades de Mejora**: Sugerencias basadas en los problemas reportados.
      4. 📈 **Proyección**: Breve predicción para el próximo periodo.
      
      El tono debe ser profesional y constructivo.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Error generating report:", error);
    return "No se pudo generar el reporte en este momento. Intente más tarde.";
  }
};