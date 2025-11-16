export default function health(heroName) {
    if (heroName.health > 50) {
        return 'healthy';
    }
    if (heroName.health > 15) {
        return 'wounded';
    }
    return 'critical';
}