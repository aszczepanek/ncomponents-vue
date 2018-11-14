export const selectUtils = {
  formatItemDisplay
}

function formatItemDisplay(item: any, display?: any): string {
  if (typeof item === 'string') return item;

  if (display) {
    if (typeof display === 'string') {
      return (item[display] || '?').toString();
    }
    else if (typeof display === 'function') {
      return (display(item) || '?').toString();
    }
    else {
      return 'Invalid display parameter';
    }
  }
  else {
    return (item['label'] || '?').toString();
  }
}