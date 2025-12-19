// CabUtils

getCabinetByNumber(aWallFace, aCabNumber) {
    const cabinets = aWallFace.GetChildren();
    
    for (let i = 0; i < cabinets.Count; i++) {
        const cabinet = cabinets[i];
        if (!cabinet.HasParameter('CABNO')) {
            continue;
        }
        if (cabinet.GetParameterValue('CABNO') === aCabNumber) {
            return cabinet;
        }
    }
    
    return null;
}
