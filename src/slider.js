export function nextIndex(current, total) {
    if (total <= 0) return 0;
    return (current + 1) % total;
}

export function prevIndex(current, total) {
    if (total <= 0) return 0;
    return (current - 1 + total) % total;
}

export function formatIndicator(current, total) {
    return `${current + 1} / ${total}`;
}

export function placeholderUrl(index) {
    return `https://via.placeholder.com/350x300/1E3A5F/00D4FF?text=Foto+${index + 1}`;
}
