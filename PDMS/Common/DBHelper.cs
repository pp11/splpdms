using PDMS.Models;
using System.Data;
using System.Data.SqlClient;

namespace PDMS.Common
{
    public class DbHelper
    {
        public DataTable GetDataTable(string qry)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                string cnct = db.Database.Connection.ConnectionString;

                SqlConnection conn = new SqlConnection(cnct);
                SqlDataAdapter da = new SqlDataAdapter();
                SqlCommand cmd = conn.CreateCommand();
                cmd.CommandText = qry;
                da.SelectCommand = cmd;
                DataTable ds = new DataTable();

                conn.Open();
                da.Fill(ds);
                conn.Close();

                return ds;
            }
        }
    }
}