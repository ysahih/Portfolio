/* Just enough of MLX42's API for cub3D to compile for the browser. */
#ifndef MLX42_H
# define MLX42_H
# include <stdint.h>
# include <stdbool.h>
typedef struct { uint32_t width; uint32_t height; uint8_t *pixels; } mlx_image_t;
typedef mlx_image_t mlx_texture_t;
typedef struct { int width; int height; } mlx_t;
enum { MLX_KEY_W, MLX_KEY_A, MLX_KEY_S, MLX_KEY_D, MLX_KEY_LEFT, MLX_KEY_RIGHT, MLX_KEY_ESCAPE, MLX_KEY_COUNT };
mlx_t			*mlx_init(int w, int h, const char *title, bool resize);
mlx_image_t		*mlx_new_image(mlx_t *mlx, uint32_t w, uint32_t h);
mlx_texture_t	*mlx_load_png(const char *path);
mlx_image_t		*mlx_texture_to_image(mlx_t *mlx, mlx_texture_t *t);
void			mlx_delete_texture(mlx_texture_t *t);
int				mlx_image_to_window(mlx_t *mlx, mlx_image_t *i, int x, int y);
bool			mlx_loop_hook(mlx_t *mlx, void (*f)(void *), void *p);
void			mlx_loop(mlx_t *mlx);
bool			mlx_is_key_down(mlx_t *mlx, int key);
void			mlx_get_mouse_pos(mlx_t *mlx, int *x, int *y);
void			mlx_set_mouse_pos(mlx_t *mlx, int x, int y);
void			mlx_put_pixel(mlx_image_t *i, uint32_t x, uint32_t y, uint32_t c);
#endif
