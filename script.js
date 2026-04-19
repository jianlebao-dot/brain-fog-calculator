// 礼拜天研究所 // 生化演算逻辑核心

// 1. 绑定神经元：告诉代码去哪里找输入框和按钮
const btn = document.getElementById('calculate-btn');
const resultSection = document.getElementById('result-section');
const fogLevelOutput = document.getElementById('fog-level');
const tacticalAdviceOutput = document.getElementById('tactical-advice');

// 2. 设定触发机制：当按钮被点击时，执行以下运算
btn.addEventListener('click', function() {
    
    // 获取用户输入的数值（如果没有输入，默认为0）
    let carbs = parseFloat(document.getElementById('carbs').value) || 0;
    let protein = parseFloat(document.getElementById('protein').value) || 0;
    let fiber = parseFloat(document.getElementById('fiber').value) || 0;

    let total = carbs + protein + fiber;

    // 防御性编程：如果什么都没填，拒绝演算
    if (total === 0) {
        alert("实验员请注意：未检测到有效营养素输入。");
        return; 
    }

    // --- 核心算法区 ---
    // 计算碳水占比 和 缓冲物质（蛋白+纤维）总量
    let carbRatio = carbs / total;
    let buffer = protein + fiber;

    let fogLevel = "";
    let advice = "";
    let color = "";

    // 逻辑分发：根据比例判定脑雾级别
    if (carbRatio > 0.60 && buffer < carbs / 2) {
        // 高碳水且缺乏缓冲：灾难级
        fogLevel = "🔴 极高风险 (生化走私中)";
        color = "#e74c3c"; // 警报红
        advice = "系统判定：血糖即将断崖式下跌！战术建议：饭后立即执行 10 分钟高强度机械抗阻（深蹲/爬楼梯），强制消耗游离血糖，手动开启 GLUT-4 机械后门。";
    } 
    else if (carbRatio > 0.45 && buffer >= carbs / 2) {
        // 中等碳水，有一定缓冲：中度风险
        fogLevel = "🟡 中度风险 (平缓波动)";
        color = "#f39c12"; // 预警黄
        advice = "系统判定：处于临界值。战术建议：绿茶/黑咖啡介入，饭后保持站立或缓慢步行 15 分钟，利用重力延缓胃排空速度。";
    } 
    else {
        // 低碳水或高缓冲：安全
        fogLevel = "🟢 极低风险 (平稳运转)";
        color = "#2ecc71"; // 安全绿
        advice = "系统判定：极佳的进包协议！血糖波动阈值已被锁定，大脑供能稳定，可直接进入高强度心流工作状态。";
    }

    // 3. 将演算结果输出到面板上
    fogLevelOutput.textContent = fogLevel;
    fogLevelOutput.style.color = color; // 根据级别改变文字颜色
    tacticalAdviceOutput.textContent = advice;

    // 4. 解除结果面板的隐藏状态，让它弹出来
    resultSection.style.display = "block";
});