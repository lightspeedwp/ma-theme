/**
 * Sanity checks for theme.json.
 *
 * @package Medical Academic
 */

const fs = require( 'fs' );
const path = require( 'path' );

const theme = JSON.parse(
	fs.readFileSync( path.resolve( __dirname, '../../theme.json' ), 'utf8' )
);

describe( 'theme.json', () => {
	it( 'uses schema version 3', () => {
		expect( theme.version ).toBe( 3 );
	} );

	it( 'declares settings and styles objects', () => {
		expect( theme.settings ).toEqual( expect.any( Object ) );
		expect( theme.styles ).toEqual( expect.any( Object ) );
	} );

	it( 'points at the WordPress schema', () => {
		expect( theme.$schema ).toMatch( /schemas\.wp\.org/ );
	} );
} );
