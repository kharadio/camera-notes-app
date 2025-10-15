export const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
    });
};

export const generateUniqueId = () => {
    return '_' + Math.random().toString(36).substr(2, 9);
};

export const validateCaption = (caption) => {
    return caption && caption.trim().length > 0;
};