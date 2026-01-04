// 工具函数模块

function formatDate(date) {
    return new Date(date).toLocaleDateString('zh-CN');
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

module.exports = { formatDate, capitalize };
