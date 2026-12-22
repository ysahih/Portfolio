/* Browser host for cub3D: stands in for MLX42 and for the file system.
   The game itself (../refs or github.com/ysahih/cub3D) is compiled unmodified. */
#include <stdarg.h>
#include <string.h>
#include "cub3D.h"

#define TEX 512
#define EXPORT(n) __attribute__((export_name(n)))

/* Implemented in JS: throws. main() therefore never returns, so `t_data info`,
   which lives on main's stack, stays valid for every later frame. */
__attribute__((import_module("host"), import_name("park"))) extern void host_park(void);

int	cub3d_main(int ac, char **av);

static uint8_t	g_textures[4][TEX * TEX * 4];
static char		g_map[4096];
static size_t	g_map_at;
static bool		g_keys[MLX_KEY_COUNT];
static mlx_t	g_mlx;
static mlx_image_t	*g_screen;
static t_data	*g_info;
static struct { void (*f)(void *); void *p; }	g_hooks[8];
static int		g_hook_count;

/* get_next_line() reads the map through these. */
int	open(const char *path, int flags, ...) { (void)path; (void)flags; g_map_at = 0; return (3); }

ssize_t	read(int fd, void *buf, size_t n)
{
	size_t	left = strlen(g_map) - g_map_at;

	(void)fd;
	if (n > left)
		n = left;
	memcpy(buf, g_map + g_map_at, n);
	g_map_at += n;
	return (n);
}

mlx_t	*mlx_init(int w, int h, const char *t, bool r) { (void)t; (void)r; g_mlx.width = w; g_mlx.height = h; return (&g_mlx); }

mlx_image_t	*mlx_new_image(mlx_t *m, uint32_t w, uint32_t h)
{
	mlx_image_t	*i = malloc(sizeof(*i));

	(void)m;
	i->width = w;
	i->height = h;
	i->pixels = calloc(w * h, 4);
	g_screen = i;
	return (i);
}

/* The map names its textures "0".."3"; JS has already painted them. */
mlx_texture_t	*mlx_load_png(const char *path)
{
	mlx_texture_t	*t = malloc(sizeof(*t));

	t->width = TEX;
	t->height = TEX;
	t->pixels = g_textures[path[0] & 3];
	return (t);
}

mlx_image_t	*mlx_texture_to_image(mlx_t *m, mlx_texture_t *t)
{
	mlx_image_t	*i = malloc(sizeof(*i));

	(void)m;
	*i = *t;
	return (i);
}

void	mlx_delete_texture(mlx_texture_t *t) { free(t); }
int		mlx_image_to_window(mlx_t *m, mlx_image_t *i, int x, int y) { (void)m; (void)i; (void)x; (void)y; return (0); }

bool	mlx_loop_hook(mlx_t *m, void (*f)(void *), void *p)
{
	(void)m;
	g_info = p;
	g_hooks[g_hook_count].f = f;
	g_hooks[g_hook_count++].p = p;
	return (true);
}

void	mlx_loop(mlx_t *m) { (void)m; host_park(); }
bool	mlx_is_key_down(mlx_t *m, int k) { (void)m; return (g_keys[k]); }
void	mlx_get_mouse_pos(mlx_t *m, int *x, int *y) { *x = m->width / 2; *y = m->height / 2; }
void	mlx_set_mouse_pos(mlx_t *m, int x, int y) { (void)m; (void)x; (void)y; }

void	mlx_put_pixel(mlx_image_t *i, uint32_t x, uint32_t y, uint32_t c)
{
	if (x < i->width && y < i->height)
		((uint32_t *)i->pixels)[y * i->width + x] = __builtin_bswap32(c);
}

EXPORT("map") char		*x_map(void) { return (g_map); }
EXPORT("texture") uint8_t	*x_texture(int n) { return (g_textures[n]); }
EXPORT("width") int		x_width(void) { return (WIDTH); }
EXPORT("height") int	x_height(void) { return (HEIGHT); }
EXPORT("pixels") uint8_t	*x_pixels(void) { return (g_screen->pixels); }
EXPORT("key") void		x_key(int k, int down) { g_keys[k] = down; }
EXPORT("x") float		x_x(void) { return (g_info->player_pos.x / SIZE); }
EXPORT("y") float		x_y(void) { return (g_info->player_pos.y / SIZE); }
EXPORT("angle") float	x_angle(void) { return (g_info->angle); }

EXPORT("speed") void	x_speed(float move, float turn)
{
	g_info->move_speed = move;
	g_info->rotate_speed = turn;
}

EXPORT("start") void	x_start(void)
{
	char	*av[] = {"cub3D", "initials.cub", 0};

	cub3d_main(2, av);
}

EXPORT("frame") void	x_frame(void)
{
	for (int i = 0; i < g_hook_count; i++)
		g_hooks[i].f(g_hooks[i].p);
}
