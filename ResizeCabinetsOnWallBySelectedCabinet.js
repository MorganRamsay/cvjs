// add options to resize cabinets on wall according to selected cabinet

if (![ASM_CLASS_BASE, ASM_CLASS_UPPER, ASM_CLASS_TALL, ASM_CLASS_ACSRY, ASM_CLASS_VANITY].includes(_cab.CLASS)) {
	return;
}

const __paramNameDXFillWall = 'MR_WALL_RESIZE_DX_FILL_WALL';
const __fieldNameDXFillWall = 'MR: Resize All 1) DX Fill (Button)';

const __paramNameDXWallFace = 'MR_WALL_RESIZE_DX_WALL_FACE';
const __fieldNameDXWallFace = 'MR: Resize All 2) DX on Wall Face (Button)';

const __paramNameDYWallFace = 'MR_WALL_RESIZE_DY_WALL_FACE';
const __fieldNameDYWallFace = 'MR: Resize All 3) DY on Wall Face (Button)';

const __paramNameDZWallFace = 'MR_WALL_RESIZE_DZ_WALL_FACE';
const __fieldNameDZWallFace = 'MR: Resize All 4) DZ on Wall Face (Button)';

// Ensure all parameters are created and configured before any logic
const __options = [
	[__paramNameDXFillWall, __fieldNameDXFillWall, VAL_BOOL, 0],
	
	[__paramNameDXWallFace, __fieldNameDXWallFace, VAL_BOOL, 0],
	[__paramNameDYWallFace, __fieldNameDYWallFace, VAL_BOOL, 0],
	[__paramNameDZWallFace, __fieldNameDZWallFace, VAL_BOOL, 0],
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

if (!_cab.HasParameter(__paramNameDXFillWall)) {
    return;
}

const __wallFace = _cab.GetParent();
if (__wallFace === null) {
	return;
}

if (_cab.GetParameterValue(__paramNameDXFillWall) === 1) {
	_cab.X = 0;
	_cab.DX = __wallFace.DX;
	_cab.SetParameter(__paramNameDXFillWall, 0, VAL_BOOL);
	return;
}

if (_cab.GetParameterValue(__paramNameDXWallFace) === 1) {
	for (const obj of __wallFace.GetChildren()) {
		if (obj.CLASS !== _cab.CLASS) {
			continue;
		}
		
		if (obj.TYPE !== _cab.TYPE) {
			continue;
		}
		
		if (obj.Y !== _cab.Y) {
			continue;
		}
		
		obj.DX = _cab.DX;
	}

	_cab.SetParameter(__paramNameDXWallFace, 0, VAL_BOOL);
	return;
}

if (_cab.GetParameterValue(__paramNameDYWallFace) === 1) {
	for (const obj of __wallFace.GetChildren()) {
		if (obj.CLASS !== _cab.CLASS) {
			continue;
		}
		
		if (obj.TYPE !== _cab.TYPE) {
			continue;
		}
		
		if (obj.Y !== _cab.Y) {
			continue;
		}
		
		obj.DY = _cab.DY;
	}

	_cab.SetParameter(__paramNameDYWallFace, 0, VAL_BOOL);
	return;
}

if (_cab.GetParameterValue(__paramNameDZWallFace) === 1) {
	for (const obj of __wallFace.GetChildren()) {
		if (obj.CLASS !== _cab.CLASS) {
			continue;
		}
		
		if (obj.TYPE !== _cab.TYPE) {
			continue;
		}
		
		if (obj.Y !== _cab.Y) {
			continue;
		}
		
		obj.DZ = _cab.DZ;
	}

	_cab.SetParameter(__paramNameDZWallFace, 0, VAL_BOOL);
	return;
}