using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Data;
using System.Drawing;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Windows.Forms;

namespace AppU13
{
    public partial class TelaGerencial : Form
    {
        public TelaGerencial()
        {
            InitializeComponent();
        }

        private void TelaGerencial_Load(object sender, EventArgs e)
        {
            label1.Text = $"Usuario Logado: {Sessao.UsuarioLogado.Login} | Perfil: {Sessao.UsuarioLogado.Perfil}";
        }
    }
}
