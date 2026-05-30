export const functionRegistry = {
    evaluate: (fn, context) => {
        try {
            const fnFn = new Function('data', 'businessData', 'return ' + fn);
            return fnFn(context.data, context.businessData);
        }
        catch {
            return false;
        }
    },
    format: (fn, context) => {
        try {
            const fnFn = new Function('value', 'data', 'businessData', 'return ' + fn);
            return fnFn(context.data.value, context.data, context.businessData);
        }
        catch {
            return context.data.value;
        }
    },
    transform: (data) => data
};
export const resolveDataPath = (path, businessData) => {
    if (!path || !businessData)
        return undefined;
    const keys = path.split('.');
    let result = businessData;
    for (const key of keys) {
        if (result && typeof result === 'object' && key in result) {
            result = result[key];
        }
        else {
            return undefined;
        }
    }
    return result;
};
export const interpolateTemplate = (template, data) => {
    if (!template)
        return '';
    return template.replace(/\{\{([^}]+)\}\}/g, (_, key) => {
        const value = key.split('.').reduce((obj, k) => {
            if (obj && typeof obj === 'object' && k in obj) {
                return obj[k];
            }
            return undefined;
        }, data);
        return value !== undefined ? String(value) : '';
    });
};
