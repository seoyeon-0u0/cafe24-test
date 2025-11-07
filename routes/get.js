var express = require('express');
var router = express.Router();

// req 타입 입력하는 방법
router.get("/", async (req, res, next) => {
  // 사용자가 작성한 입장코드
  const { code: userCode } = req.query;

  // 카페24 입장 코드 인증
  const code = "123dfgfg";

  // 코드가 없거나 일치하지 않으면 인증 실패
  if (!userCode || userCode !== code) {
    const success = false;
    res.json({ success });
    return;
  }

  // 성공값 리턴
  const success = true;
  res.json({ success });

});
module.exports = router;