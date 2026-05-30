import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useMemo, useState, useCallback } from 'react';
import { functionRegistry, interpolateTemplate } from '@/lib/functions';
export const FormBuilder = React.memo(({ config, businessData }) => {
    const { title, fields = [], submitAction, cancelAction, visible } = config;
    const [formData, setFormData] = useState({});
    const [errors, setErrors] = useState({});
    const isVisible = useMemo(() => {
        if (!visible)
            return true;
        return functionRegistry.evaluate(visible, { data: { formData }, businessData });
    }, [visible, formData, businessData]);
    const handleFieldChange = useCallback((name, value) => {
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: '' }));
        }
    }, [errors]);
    const validateField = useCallback((field) => {
        if (!field.required)
            return '';
        const value = formData[field.name];
        if (value === undefined || value === null || value === '') {
            return 'This field is required';
        }
        if (field.validation) {
            try {
                const isValid = functionRegistry.evaluate(`data.${field.name} ${field.validation}`, { data: formData, businessData });
                if (!isValid)
                    return 'Invalid value';
            }
            catch {
                return 'Invalid value';
            }
        }
        return '';
    }, [formData, businessData]);
    const handleSubmit = useCallback(() => {
        const newErrors = {};
        fields.forEach((field) => {
            const error = validateField(field);
            if (error)
                newErrors[field.name] = error;
        });
        setErrors(newErrors);
        if (Object.keys(newErrors).length === 0 && submitAction) {
            functionRegistry.evaluate(submitAction, { data: formData, businessData });
        }
    }, [fields, formData, submitAction, businessData, validateField]);
    const handleCancel = useCallback(() => {
        if (cancelAction) {
            functionRegistry.evaluate(cancelAction, { data: formData, businessData });
        }
    }, [cancelAction, formData, businessData]);
    const interpolatedTitle = useMemo(() => {
        if (!title)
            return null;
        return interpolateTemplate(title, businessData || {});
    }, [title, businessData]);
    if (!isVisible)
        return null;
    const renderField = (field) => {
        const commonProps = {
            id: field.name,
            value: formData[field.name] ?? '',
            onChange: (e) => handleFieldChange(field.name, e.target.value),
            'aria-invalid': !!errors[field.name]
        };
        switch (field.type) {
            case 'select':
                return (_jsxs("select", { ...commonProps, className: "w-full border-gray-300 rounded-md px-3 py-2", children: [_jsx("option", { value: "", children: "Select..." }), field.options?.map((opt) => (_jsx("option", { value: opt.value, children: opt.label }, String(opt.value))))] }));
            case 'checkbox':
                return (_jsx("input", { ...commonProps, type: "checkbox", checked: !!formData[field.name], onChange: (e) => handleFieldChange(field.name, e.target.checked), className: "h-4 w-4 text-blue-600 rounded" }));
            case 'number':
                return (_jsx("input", { ...commonProps, type: "number", className: "w-full border-gray-300 rounded-md px-3 py-2" }));
            case 'date':
                return (_jsx("input", { ...commonProps, type: "date", className: "w-full border-gray-300 rounded-md px-3 py-2" }));
            default:
                return (_jsx("input", { ...commonProps, type: "text", className: "w-full border-gray-300 rounded-md px-3 py-2" }));
        }
    };
    return (_jsxs("div", { className: "bg-white rounded-lg shadow p-4 border border-gray-200", children: [interpolatedTitle && _jsx("h3", { className: "text-lg font-medium mb-4", children: interpolatedTitle }), _jsxs("form", { onSubmit: (e) => {
                    e.preventDefault();
                    handleSubmit();
                }, className: "space-y-4", children: [fields.map((field) => (_jsxs("div", { className: "space-y-1", children: [_jsxs("label", { htmlFor: field.name, className: "block text-sm font-medium text-gray-700", children: [interpolateTemplate(field.label, businessData || {}), field.required && _jsx("span", { className: "text-red-500", children: "*" })] }), renderField(field), errors[field.name] && (_jsx("p", { className: "text-xs text-red-500", children: errors[field.name] }))] }, field.name))), _jsxs("div", { className: "flex space-x-2 pt-2", children: [_jsx("button", { type: "submit", className: "px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700", children: "Submit" }), cancelAction && (_jsx("button", { type: "button", onClick: handleCancel, className: "px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300", children: "Cancel" }))] })] })] }));
});
FormBuilder.displayName = 'FormBuilder';
