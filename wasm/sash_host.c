/* Browser host for the front half of Sash: tokenize() and analyze_syntax(),
   compiled unmodified from github.com/ysahih/Sash. Syntax errors go to an
   in-memory stderr. JS uses a fresh instance per command line. */
#include <string.h>
#include "minishell.h"

#define EXPORT(n) __attribute__((export_name(n)))

static char		g_line[1024];
static char		g_err[1024];
static t_lexer	*g_node;

void	ft_putstr_fd(char *s, int fd) { (void)fd; strncat(g_err, s, sizeof(g_err) - strlen(g_err) - 1); }

/* Defined next to expand() in lexer_utils01.c; expansion is not used here. */
char	*find_var(t_var *var, char *s) { (void)var; return (s); }
char	*ft_strdup(char *s) { return (strdup(s)); }

EXPORT("line") char		*x_line(void) { return (g_line); }
EXPORT("err") char		*x_err(void) { return (g_err); }
EXPORT("lex") t_lexer	*x_lex(void) { return (g_node = tokenize(g_line)); }
EXPORT("type") int		x_type(void) { return (g_node->type); }
EXPORT("text") char		*x_text(void) { return (g_node->str); }
EXPORT("next") t_lexer	*x_next(void) { return (g_node = g_node->next); }
EXPORT("check") int		x_check(void) { return (g_node ? analyze_syntax(g_node) : 1); }
