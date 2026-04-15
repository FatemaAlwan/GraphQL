function drawAuditGraph(upAmount, downAmount) {
       
    const textColor = getComputedStyle(document.body).getPropertyValue('--text-color').trim();
    const maxHeight = 200;
    const maxAmount = Math.max(upAmount, downAmount);
    const upHeight = (upAmount / maxAmount) * maxHeight;
    const downHeight = (downAmount / maxAmount) * maxHeight;
    // const ratio = (upAmount / downAmount).toFixed(1);

    const svgHTML = `
        <svg width="400" height="300" style="display:block; margin:auto;">


            <rect x="60" y="${260 - upHeight}" 
                  width="100" height="${upHeight}" 
                  fill="#1D9E75" rx="4"/>
            <text x="110" y="${260 - upHeight - 8}" 
                  text-anchor="middle" font-size="12" fill="${textColor}">
                ${(upAmount / 1000).toFixed(0)} kB
            </text>
            <text x="110" y="280" 
                  text-anchor="middle" font-size="13" fill="${textColor}">
                Given
            </text>

            <rect x="240" y="${260 - downHeight}" 
                  width="100" height="${downHeight}" 
                  fill="#D85A30" rx="4"/>
            <text x="290" y="${260 - downHeight - 8}" 
                  text-anchor="middle" font-size="12" fill="${textColor}">
                ${(downAmount / 1000).toFixed(0)} kB
            </text>
            <text x="290" y="280" 
                  text-anchor="middle" font-size="13" fill="${textColor}">
                Received
            </text>

            <line x1="40" y1="260" x2="380" y2="260" 
                  stroke="${textColor}" stroke-width="1"/>
        </svg>
    `;

    document.getElementById('audit-graph').innerHTML = svgHTML;
}

function drawXpGraph(transactions) {
    const textColor = getComputedStyle(document.body).getPropertyValue('--text-color').trim();

    const sorted = transactions.slice().sort(function(a, b) {
        return new Date(a.createdAt) - new Date(b.createdAt);
    });

    let running = 0;
    const points = sorted.map(function(t) {
        running += t.amount;
        return {
            date: new Date(t.createdAt),
            total: running
        };
    });

    const firstDate = points[0].date.getTime();
    const lastDate  = points[points.length - 1].date.getTime();
    const maxXP     = points[points.length - 1].total;

    const W = 500;
    const H = 250;
    const pad = 40;

    const coords = points.map(function(p) {
        const x = pad + ((p.date.getTime() - firstDate) / (lastDate - firstDate)) * (W - pad * 2);
        const y = pad + (1 - p.total / maxXP) * (H - pad * 2);
        return { x: x, y: y, total: p.total };
    });

    let pathD = 'M ' + coords[0].x + ' ' + coords[0].y;
    for (let i = 1; i < coords.length; i++) {
        pathD += ' L ' + coords[i].x + ' ' + coords[i].y;
    }

    let dots = '';
    coords.forEach(function(c) {
        dots += `<circle cx="${c.x}" cy="${c.y}" r="3" fill="#1D9E75"/>`;
    });

    const svgHTML = `
        <svg width="${W}" height="${H}" style="display:block; margin:auto;">

     

            <path d="${pathD}" 
                  fill="none" stroke="#1D9E75" stroke-width="2"/>

            ${dots}

            <line x1="${pad}" y1="${H - pad}" 
                  x2="${W - pad}" y2="${H - pad}" 
                  stroke="${textColor}" stroke-width="1"/>
            <line x1="${pad}" y1="${pad}" 
                  x2="${pad}" y2="${H - pad}" 
                  stroke="${textColor}" stroke-width="1"/>

            <text x="${pad}" y="${H - pad + 16}" 
                  font-size="11" fill="${textColor}">Start</text>
            <text x="${W - pad}" y="${H - pad + 16}" 
                  text-anchor="end" font-size="11" fill="${textColor}">Now</text>

            <text x="${pad - 4}" y="${pad}" 
                  text-anchor="end" font-size="11" fill="${textColor}">
                ${Math.round(maxXP / 1000)}k
            </text>
            <text x="${pad - 4}" y="${H - pad}" 
                  text-anchor="end" font-size="11" fill="${textColor}">0</text>

        </svg>
    `;

    document.getElementById('xp-graph').innerHTML = svgHTML;
}