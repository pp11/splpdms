using PDMS.Models;
using System.Linq;

namespace PDMS.Areas.Transaction.DAO
{
    public class UnitInfoDAO
    {
        public object GetUnitInfo()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var AllUnitInfo = (from u in db.UnitInfoes
                                   select new
                                   {
                                       u.UnitID,
                                       u.UnitMeasure,
                                       u.UnitName
                                   }).ToList();
                return AllUnitInfo;
            }
        }
    }
}