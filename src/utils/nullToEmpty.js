function nullToEmpty(obj) {
  if (Array.isArray(obj)) {
    return obj.map(item => nullToEmpty(item));
  }
  
  if (obj !== null && typeof obj === 'object') {
    const result = {};
    for (let key in obj) {
      result[key] = obj[key] === null ? '' : nullToEmpty(obj[key]);
    }
    return result;
  }
  
  return obj === null ? '' : obj;
}

module.exports = { nullToEmpty };