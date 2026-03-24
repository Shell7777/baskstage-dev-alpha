import { Grid, Box, Typography, Button, Paper } from '@material-ui/core';
import { SignInPageProps } from '@backstage/core-plugin-api';
import { microsoftAuthApiRef, useApi } from '@backstage/core-plugin-api';
import { UserIdentity } from '@backstage/core-components';
import backgroundImage from '../../assets/background-delfosti.jpg';
import { useState } from 'react';
import { useMountEffect } from '@react-hookz/web';

export const CustomSignInPage = ({ onSignInSuccess }: SignInPageProps) => {
    const authApi = useApi(microsoftAuthApiRef);
    const [error, setError] = useState<Error | undefined>();

    const login = async ({ instantPopup }: { instantPopup: boolean }) => {
        try {
            let identityResponse = await authApi.getBackstageIdentity({
                optional: true,
            });

            if (!identityResponse && instantPopup) {
                identityResponse = await authApi.getBackstageIdentity({
                    instantPopup: true,
                });
            }

            if (!identityResponse) {
                return;
            }

            const profile = await authApi.getProfile();

            onSignInSuccess(
                UserIdentity.create({
                    identity: identityResponse.identity,
                    authApi,
                    profile,
                }),
            );
        } catch (err) {
            setError(err as Error);
        }
    };

    // Al montar, intenta restaurar la sesión existente sin mostrar popup
    useMountEffect(() => {
        login({ instantPopup: false });
    });

    const handleLogin = () => {
        login({ instantPopup: true });
    };

    return (
        <Grid container style={{ height: '100vh' }}>
            <Grid item xs={false} sm={4} md={7} style={{
                backgroundImage: `url(${backgroundImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                padding: '40px',
                color: 'white'
            }}>
                <Box style={{ background: 'rgba(0,0,0,0.8)', padding: '20px', borderRadius: '8px' }}>
                    <Typography variant="h2" style={{ fontWeight: 'bold' }}>Delfos Portal Developers</Typography>
                    <Typography variant="h5">"Simply all the tools that my team and I need."</Typography>
                </Box>
            </Grid>

            <Grid item xs={12} sm={8} md={5} component={Paper} elevation={6} square>
                <Box my={8} mx={4} display="flex" flexDirection="column" alignItems="center" justifyContent="center" height="70%">
                    <Typography variant="h4" gutterBottom>Bienvenido de nuevo</Typography>
                    <Typography variant="body1" color="textSecondary" align="center" style={{ marginBottom: '30px' }}>
                        Accede a tu portal de desarrolladores para gestionar tus servicios y APIs.
                    </Typography>

                    {error && (
                        <Typography variant="body2" color="error" style={{ marginBottom: '16px' }}>
                            {error.message}
                        </Typography>
                    )}

                    <Button
                        variant="contained"
                        fullWidth
                        onClick={handleLogin}
                        style={{
                            backgroundColor: '#0078d4',
                            color: 'white',
                            padding: '12px',
                            borderRadius: '25px',
                            textTransform: 'none',
                            fontSize: '1.1rem'
                        }}
                    >
                        Ingresar con Microsoft
                    </Button>

                    <Box mt={5}>
                        <Typography variant="body2" color="textSecondary">
                            © {new Date().getFullYear()} Delfos Team App
                        </Typography>
                    </Box>
                </Box>
            </Grid>
        </Grid>
    );
};