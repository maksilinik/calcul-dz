export function isIpValid(ip: string): boolean {
    const ipPattern = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/;
    
    if (!ipPattern.test(ip)) {
      return false;
    }
    
    const octets = ip.split('.');
    
    return octets.every((octet) => {
      const num = Number(octet);
      return num >= 0 && num <= 255 && octet === num.toString();
    });
  }