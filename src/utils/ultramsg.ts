export interface UltraMsgConfig {
  instanceId: string;
  token: string;
  enabled: boolean;
}

export const DEFAULT_ULTRAMSG_CONFIG: UltraMsgConfig = {
  instanceId: '',
  token: '',
  enabled: true
};

export interface UltraMsgSendResult {
  success: boolean;
  messageId?: string;
  error?: string;
}

/**
 * Sends a WhatsApp message via UltraMsg API
 */
export async function sendUltraMsgWhatsApp(
  phone: string,
  message: string,
  config: UltraMsgConfig = DEFAULT_ULTRAMSG_CONFIG
): Promise<UltraMsgSendResult> {
  if (!config.enabled) {
    return { success: false, error: 'خدمة الواتساب التلقائية غير مفعلة' };
  }

  // If credentials are empty, log warning and return graceful message
  if (!config.instanceId || !config.token) {
    console.warn('UltraMsg credentials not configured');
    return {
      success: false,
      error: 'يرجى إدخال Instance ID و Token الخاصة بـ UltraMsg لتفعيل الإرسال التلقائي'
    };
  }

  try {
    const rawDigits = phone.replace(/\D/g, '');
    let cleanPhone = rawDigits;
    if (rawDigits.startsWith('0')) {
      cleanPhone = '962' + rawDigits.slice(1);
    } else if (!rawDigits.startsWith('962')) {
      cleanPhone = '962' + rawDigits;
    }

    const url = `https://api.ultramsg.com/${config.instanceId}/messages/chat`;
    const params = new URLSearchParams();
    params.append('token', config.token);
    params.append('to', cleanPhone);
    params.append('body', message);
    params.append('priority', '10');

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: params.toString(),
    });

    const data = await response.json();

    if (data && (data.sent === 'true' || data.sent === true || data.id)) {
      return { success: true, messageId: data.id || String(data.sent) };
    } else {
      return {
        success: false,
        error: data.error || data.message || (typeof data === 'string' ? data : 'تعذر إرسال الرسالة من الترا مسج')
      };
    }
  } catch (err: any) {
    console.error('UltraMsg API Call Error:', err);
    return {
      success: false,
      error: err.message || 'حدث خطأ أثناء الاتصال بسيرفر UltraMsg'
    };
  }
}
