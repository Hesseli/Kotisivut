//Määrittelee tulostus asetukset
function printColorChips() {
    const colorChips = document.querySelector('.colorchips');
    const printWindow = window.open('', 'PrintWindow', 'height=800,width=1000');
    printWindow.document.write('<html><head><title>Värilastut</title>');
    printWindow.document.write('<style type="text/css">');
    printWindow.document.write('.colorchips { display: flex; }');
    printWindow.document.write('.colorchip1, .colorchip2, .colorchip3 {');
    printWindow.document.write('width: 20em;');
    printWindow.document.write('height: 30em;');
    printWindow.document.write('}');
    printWindow.document.write(`.colorchip1 { background-color: ${colors[0]}; }`);
    printWindow.document.write(`.colorchip2 { background-color: ${colors[1]}; }`);
    printWindow.document.write(`.colorchip3 { background-color: ${colors[2]}; }`);
    printWindow.document.write('.hex-code {');
    printWindow.document.write('color: #000000;');
    printWindow.document.write('font-size: 30px;');
    printWindow.document.write('text-align: center;');
    printWindow.document.write('}');
    printWindow.document.write('</style>');
    printWindow.document.write('</head><body>');
    printWindow.document.write(colorChips.outerHTML);
    printWindow.document.write('</body></html>');
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
    printWindow.close();
  }