// Gram Go - Printable / PDF Gujarati Order Invoice Generator

export function openPrintableInvoice(order, selectedVillage) {
  if (!order) return;

  const villageName = order.village?.name_gu || order.village?.name || order.villageName || selectedVillage?.name_gu || selectedVillage?.name || 'વિહાર';
  const houseAddr = order.village?.houseAddress || order.houseAddress || selectedVillage?.houseAddress || 'મુખ્ય ગામ વિસ્તાર';
  const items = Array.isArray(order.items) ? order.items : [];
  const subtotal = order.subtotal ?? items.reduce((s, i) => s + Number(i.price || 0), 0);
  const deliveryFee = order.deliveryFee ?? 0;
  const discountAmount = order.discountAmount ?? 0;
  const total = order.total ?? Math.max(0, subtotal + deliveryFee - discountAmount);

  const escapeHtml = (str) =>
    String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const rowsHtml = items
    .map(
      (item, idx) => `
      <tr>
        <td style="padding:8px;border-bottom:1px solid #e2e8f0;">${idx + 1}</td>
        <td style="padding:8px;border-bottom:1px solid #e2e8f0;font-weight:700;">${escapeHtml(item.name)}</td>
        <td style="padding:8px;border-bottom:1px solid #e2e8f0;text-align:center;">${item.qty || 1}</td>
        <td style="padding:8px;border-bottom:1px solid #e2e8f0;text-align:right;font-weight:700;">₹${item.price}</td>
      </tr>`
    )
    .join('');

  const html = `<!doctype html>
<html lang="gu">
<head>
  <meta charset="UTF-8" />
  <title>Gram Go Bill #${escapeHtml(order.id)}</title>
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Gujarati:wght@400;600;700;800&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Noto Sans Gujarati', sans-serif; background: #f8fafc; color: #0f172a; padding: 24px; }
    .card { max-width: 680px; margin: 0 auto; background: #fff; border: 1px solid #cbd5e1; border-radius: 16px; padding: 24px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); }
    .hdr { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #15803d; padding-bottom: 14px; margin-bottom: 16px; }
    .brand { font-size: 24px; font-weight: 800; color: #14532d; }
    .sub { font-size: 12px; color: #475569; }
    .meta { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 12px; padding: 12px; font-size: 13px; margin-bottom: 16px; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; margin-bottom: 16px; }
    th { background: #f1f5f9; padding: 8px; text-align: left; font-size: 12px; color: #475569; }
    .summary { border-top: 2px dashed #cbd5e1; padding-top: 12px; font-size: 13px; }
    .row { display: flex; justify-content: space-between; margin-bottom: 5px; }
    .total { font-size: 18px; font-weight: 800; color: #14532d; border-top: 1px solid #cbd5e1; padding-top: 8px; margin-top: 6px; }
    .actions { text-align: center; margin-top: 20px; }
    button { background: #15803d; color: #fff; border: none; padding: 10px 20px; border-radius: 10px; font-weight: 700; cursor: pointer; font-family: inherit; }
    @media print { .actions { display: none; } body { background: #fff; padding: 0; } .card { box-shadow: none; border: none; } }
  </style>
</head>
<body>
  <div class="card">
    <div class="hdr">
      <div>
        <div class="brand">Gram Go | ગ્રામ ગો</div>
        <div class="sub">“તમારા દરવાજે, તમારા ગામમાં” • ગ્રામીણ ઓર્ડર રસીદ</div>
      </div>
      <div style="text-align:right;font-size:13px;">
        <div><strong>બિલ નં:</strong> #${escapeHtml(order.id)}</div>
        <div style="color:#64748b;">સમય: ${escapeHtml(order.createdAt || 'આજે')}</div>
      </div>
    </div>

    <div class="meta">
      <div>
        <strong>ગ્રાહક & સરનામું:</strong><br/>
        ${escapeHtml(order.customerName || 'ગ્રામ ગો ગ્રાહક')}<br/>
        ગામ: ${escapeHtml(villageName)}<br/>
        સરનામું: ${escapeHtml(houseAddr)}
      </div>
      <div style="text-align:right;">
        <strong>પેમેન્ટ વિગતો:</strong><br/>
        ${escapeHtml(order.paymentMethod || 'UPI / COD')}<br/>
        સ્ટેટસ: <strong>${order.paymentStatus === 'PAID' ? 'ચૂકવેલ (PAID ✓)' : 'ડિલિવરી પર રોકડ (COD)'}</strong><br/>
        ${order.transactionId ? `Txn ID: ${escapeHtml(order.transactionId)}` : ''}
      </div>
    </div>

    <table>
      <thead>
        <tr>
          <th>#</th>
          <th>વસ્તુનું નામ</th>
          <th style="text-align:center;">જથ્થો</th>
          <th style="text-align:right;">કિંમત</th>
        </tr>
      </thead>
      <tbody>
        ${rowsHtml}
      </tbody>
    </table>

    <div class="summary">
      <div class="row"><span>સામાનનો સરવાળો:</span><span>₹${subtotal}</span></div>
      <div class="row"><span>ડિલિવરી ચાર્જ:</span><span>${deliveryFee === 0 ? 'મફત (₹0)' : `₹${deliveryFee}`}</span></div>
      ${discountAmount > 0 ? `<div class="row" style="color:#15803d;font-weight:700;"><span>કૂપન ડિસ્કાઉન્ટ (${escapeHtml(order.couponCode || '')}):</span><span>-₹${discountAmount}</span></div>` : ''}
      <div class="row total"><span>કુલ ચૂકવવાપાત્ર રકમ:</span><span>₹${total}</span></div>
    </div>

    <div class="actions">
      <button onclick="window.print()">🖨️ બિલ પ્રિન્ટ કરો / PDF સેવ કરો</button>
    </div>
  </div>
</body>
</html>`;

  const win = window.open('', '_blank', 'width=760,height=820');
  if (win) {
    win.document.open();
    win.document.write(html);
    win.document.close();
  }
}
