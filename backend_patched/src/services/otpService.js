exports.generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString(); // 6 หลัก
};

exports.generateExpiry = () => {
  const now = new Date();
  now.setMinutes(now.getMinutes() + 10); // หมดอายุใน 10 นาที
  return now;
};
