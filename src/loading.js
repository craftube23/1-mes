export const loadingSteps = [
    '🔍 Iniciando reconocimiento facial...',
    '👁️ Escaneando rostro...',
    '💕 Comprobando si eres la mejor novia...',
    '✅ ¡DATOS CONFIRMADOS! Eres Danna ❤️',
    '🚀 Cargando memorias...'
];

const stepIcons = ['🔍', '👁️', '💕', '✅'];

export function iconForStep(step) {
    return stepIcons[step] ?? '🚀';
}

export function progressPercent(step, total = loadingSteps.length) {
    if (total <= 0) return 0;
    return ((step + 1) / total) * 100;
}
