using PDMS.Models;
using System;
using System.Linq;
using System.Web;

namespace PDMS.Areas.Transaction.DAO
{
    public class ActivityTaskDAO
    {
        public object GetActivityList()
        {
            string departmentCode = HttpContext.Current.Session["DepartmentCode"].ToString();
            using (PDMSEntities db = new PDMSEntities())
            {
                //var activityTaskList = db.ActivityTaskMappings.Select(x => x).Distinct().ToList();
                var activityList = (from a in db.ActivityTaskMappings
                                    where a.DepartmentCode == departmentCode
                                    select new
                                    {
                                        a.ActivityID,
                                        a.ActivityName
                                    }).Distinct().ToList();
                return activityList;
            }
        }

        public object GetTaskList(string activityId)
        {
            string departmentCode = HttpContext.Current.Session["DepartmentCode"].ToString();
            int intActivityID = Convert.ToInt32(activityId);
            using (PDMSEntities db = new PDMSEntities())
            {
                //var activityTaskList = db.ActivityTaskMappings.Select(x => x).Distinct().ToList();
                var activityList = (from a in db.ActivityTaskMappings
                                    where a.ActivityID == intActivityID && a.DepartmentCode == departmentCode
                                    select new
                                    {
                                        a.ActivityID,
                                        a.ActivityName,
                                        a.ActivityTaskID,
                                        a.TaskName
                                    }).Distinct().ToList();
                return activityList;
            }
        }
    }
}