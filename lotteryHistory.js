const lotteryHistory = [
    {
        id: 1,
        date: '2024-01-15 14:30:00',
        totalPersons: 10,
        groupCount: 2,
        groups: [
            { name: '第 1 组', members: ['张三', '李四', '王五', '赵六', '钱七'] },
            { name: '第 2 组', members: ['孙八', '周九', '吴十', '郑十一', '王十二'] }
        ]
    }
];

function saveLotteryResult(groups) {
    const newRecord = {
        id: Date.now(),
        date: new Date().toLocaleString('zh-CN'),
        totalPersons: groups.reduce((sum, g) => sum + g.members.length, 0),
        groupCount: groups.length,
        groups: groups.map((g, i) => ({
            name: g.name || `第 ${i + 1} 组`,
            members: [...g.members]
        }))
    };
    
    lotteryHistory.unshift(newRecord);
    
    if (lotteryHistory.length > 100) {
        lotteryHistory.pop();
    }
    
    return newRecord;
}

function getLotteryHistory() {
    return [...lotteryHistory];
}

function getLotteryRecordById(id) {
    return lotteryHistory.find(record => record.id === id);
}

function deleteLotteryRecord(id) {
    const index = lotteryHistory.findIndex(record => record.id === id);
    if (index !== -1) {
        return lotteryHistory.splice(index, 1)[0];
    }
    return null;
}

function clearLotteryHistory() {
    lotteryHistory.length = 0;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        lotteryHistory,
        saveLotteryResult,
        getLotteryHistory,
        getLotteryRecordById,
        deleteLotteryRecord,
        clearLotteryHistory
    };
}