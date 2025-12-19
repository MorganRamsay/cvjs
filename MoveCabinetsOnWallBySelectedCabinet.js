// add options to reposition cabinets on wall according to selected cabinet

if (![ASM_CLASS_BASE, ASM_CLASS_UPPER, ASM_CLASS_TALL, ASM_CLASS_ACSRY, ASM_CLASS_VANITY].includes(_cab.CLASS)) {
	return;
}

const __paramNameXWallFace = 'MR_WALL_REPOSITION_X_WALL_FACE';
const __fieldNameXWallFace = 'MR: Reposition All 1) X on Wall Face (Button)';

const __paramNameYWallFace = 'MR_WALL_REPOSITION_Y_WALL_FACE';
const __fieldNameYWallFace = 'MR: Reposition All 2) Y on Wall Face (Button)';

const __paramNameZWallFace = 'MR_WALL_REPOSITION_Z_WALL_FACE';
const __fieldNameZWallFace = 'MR: Reposition All 3) Z on Wall Face (Button)';

// Ensure all parameters are created and configured before any logic
const __options = [
	[__paramNameXWallFace, __fieldNameXWallFace, VAL_BOOL, 0],
	[__paramNameYWallFace, __fieldNameYWallFace, VAL_BOOL, 0],
	[__paramNameZWallFace, __fieldNameZWallFace, VAL_BOOL, 0],
];

__options.forEach(([__paramName, __fieldName, __fieldType, __fieldDef]) => {
    if (!_cab.HasParameter(__paramName)) {
    	_cab.SetParameter(__paramName, __fieldDef, __fieldType);
        _cab.ModifyParameter(__paramName, PARMOD_STYLE, PARSTYLE_ATTRIBUTE);
        _cab.ModifyParameter(__paramName, PARMOD_DESC, __fieldName);
    } else {
        if (_cab.GetParameterValue(__paramName) !== __fieldName) {
            _cab.ModifyParameter(__paramName, PARMOD_DESC, __fieldName);
        }
    }
});

if (!_cab.HasParameter(__paramNameXWallFace)) {
    return;
}

const __wallFace = _cab.GetParent();
if (__wallFace === null) {
	return;
}

if (_cab.GetParameterValue(__paramNameXWallFace) === 1) {
	for (const obj of __wallFace.GetChildren()) {
		if (obj.CLASS !== _cab.CLASS) {
			continue;
		}
		
		if (obj.TYPE !== _cab.TYPE) {
			continue;
		}
		
		obj.X = _cab.X;
	}

	_cab.SetParameter(__paramNameXWallFace, 0, VAL_BOOL);
	return;
}

if (_cab.GetParameterValue(__paramNameYWallFace) === 1) {
	for (const obj of __wallFace.GetChildren()) {
		if (obj.CLASS !== _cab.CLASS) {
			continue;
		}
		
		if (obj.TYPE !== _cab.TYPE) {
			continue;
		}
		
		obj.Y = _cab.Y;
	}

	_cab.SetParameter(__paramNameYWallFace, 0, VAL_BOOL);
	return;
}

if (_cab.GetParameterValue(__paramNameZWallFace) === 1) {
	for (const obj of __wallFace.GetChildren()) {
		if (obj.CLASS !== _cab.CLASS) {
			continue;
		}
		
		if (obj.TYPE !== _cab.TYPE) {
			continue;
		}
		
		obj.Z = _cab.Z;
	}

	_cab.SetParameter(__paramNameZWallFace, 0, VAL_BOOL);
	return;
}