// add options to resize a cabinet by copying another cabinet's dimensions using its cabinet number

if (![ASM_CLASS_BASE, ASM_CLASS_UPPER, ASM_CLASS_TALL, ASM_CLASS_ACSRY, ASM_CLASS_VANITY].includes(_cab.CLASS)) {
	return;
}

const __paramNameCAB = 'MR_WALL_RESIZE_CABNO';
const __fieldNameCAB = 'MR: Resize 1) Reference Cab #';

const __paramNameDX  = 'MR_WALL_RESIZE_DX';
const __fieldNameDX  = 'MR: Resize 2) DX (Button)';

const __paramNameDY  = 'MR_WALL_RESIZE_DY';
const __fieldNameDY  = 'MR: Resize 3) DY (Button)';

const __paramNameDZ  = 'MR_WALL_RESIZE_DZ';
const __fieldNameDZ  = 'MR: Resize 4) DZ (Button)';

// Ensure all parameters are created and configured before any logic
const __options = [
	[__paramNameCAB, __fieldNameCAB, VAL_INTEGER, -1],
	
	[__paramNameDX, __fieldNameDX, VAL_BOOL, 0],
	[__paramNameDY, __fieldNameDY, VAL_BOOL, 0],	
	[__paramNameDZ, __fieldNameDZ, VAL_BOOL, 0],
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

if (!_cab.HasParameter(__paramNameCAB)) {
    return;
}

const __wallFace = _cab.GetParent();
if (__wallFace === null) {
	return;
}

const __cabno = _cab.GetParameterValue(__paramNameCAB) || -1;

if (__cabno <= -1) {
	_cab.SetParameter(__paramNameDX, 0, VAL_BOOL);	
	_cab.SetParameter(__paramNameDY, 0, VAL_BOOL);	
	_cab.SetParameter(__paramNameDZ, 0, VAL_BOOL);
	
	return;
}

const targetCabinet = _cabutils.getCabinetByNumber(__wallFace, __cabno);
if (targetCabinet === null) {
	return;
}

if (_cab.GetParameterValue(__paramNameDX) === 1) {
	if (_cab.CLASS !== targetCabinet.CLASS) {
		return;
	}
	
	if (_cab.TYPE !== targetCabinet.TYPE) {
		return;
	}
	
	if (_cab.Y !== targetCabinet.Y) {
		return;
	}
	
	_cab.DX = targetCabinet.DX;
	
	_cab.SetParameter(__paramNameDX, 0, VAL_BOOL);
	return;
}

if (_cab.GetParameterValue(__paramNameDY) === 1) {
	if (_cab.CLASS !== targetCabinet.CLASS) {
		return;
	}
	
	if (_cab.TYPE !== targetCabinet.TYPE) {
		return;
	}
	
	if (_cab.Y !== targetCabinet.Y) {
		return;
	}
	
	_cab.DY = targetCabinet.DY;
	
	_cab.SetParameter(__paramNameDY, 0, VAL_BOOL);
	return;
}

if (_cab.GetParameterValue(__paramNameDZ) === 1) {
	if (_cab.CLASS !== targetCabinet.CLASS) {
		return;
	}
	
	if (_cab.TYPE !== targetCabinet.TYPE) {
		return;
	}
	
	if (_cab.Y !== targetCabinet.Y) {
		return;
	}
	
	_cab.DZ = targetCabinet.DZ;
	
	_cab.SetParameter(__paramNameDZ, 0, VAL_BOOL);
	return;
}