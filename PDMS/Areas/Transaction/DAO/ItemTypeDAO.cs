using PDMS.Models;
using System.Linq;

namespace PDMS.Areas.Transaction.DAO
{
    public class ItemTypeDAO
    {
        public object GetActiveItemTypeList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var itemList = db.ItemTypeInfoes.Where(f => f.Status == "Active").DefaultIfEmpty().Select(x => x).OrderBy(x => x.ItemTypeName).ToList();
                return itemList;
            }
        }

        public object GetItemTypeListForApiEx()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var itemList = db.ItemTypeInfoes.Where(f => f.ItemTypeName == "API" || f.ItemTypeName == "Excipient").DefaultIfEmpty().Select(x => x).OrderBy(x => x.ItemTypeName).ToList();
                return itemList;
            }
        }

        public object GetItemTypeListForTools()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var itemList = db.ItemTypeInfoes.Where(f => f.Category == "Tools").DefaultIfEmpty().Select(x => x).OrderBy(x => x.ItemTypeCode).ToList();
                return itemList;
            }
        }
    }
}