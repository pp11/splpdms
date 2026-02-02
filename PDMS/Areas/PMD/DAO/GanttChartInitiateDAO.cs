using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.PMD.DAO
{
    public class GanttChartInitiateDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        private readonly CommonMailer _mailer = new CommonMailer();

        public object GetProjectList(string department)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var AllProjectList = (from p in db.ProjectApprovalMsts
                                      join v in db.VW_ProductProposal on p.ProjectNo equals v.ProjectNo
                                      join r in db.EmpProjectMappings on p.ProjectNo equals r.ProjectNo
                                      where p.ApprovalStatus == "Approved" && !(from u in db.GanttChartMsts select u.ProjectNo).Contains(p.ProjectNo)
                                      && r.EmployeeID == empId
                                      && v.Department == department
                                      // orderby p.ProjectNo descending
                                      select new
                                      {
                                          v.ProposalNo,
                                          p.ProjectNo,
                                          v.GenericStrength,
                                          v.DosageName,
                                          v.ProposalDate,
                                          PreparedBy = v.Username,
                                      }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return AllProjectList;
            }
        }

        public object GetGanttChartList(string department)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                string departmentCode = HttpContext.Current.Session["DepartmentCode"].ToString();
                var AllGanttChartList = (from g in db.GanttChartMsts
                                         join v in db.VW_ProductProposal on g.ProjectNo equals v.ProjectNo
                                         join r in db.EmpProjectMappings on v.ProjectNo equals r.ProjectNo
                                         join gd in db.GanttChartApprovalDtls on g.GanttChartMstID equals gd.GanttChartID into granttAppr
                                         from gd in granttAppr.DefaultIfEmpty()
                                         where
                                             //    !(from u in db.GanttChartApprovalDtls where u.ApprovalStatus == "NotApproved" || u.ApprovalStatus == "Approved" select u.GanttChartID).Contains(g.GanttChartMstID)
                                             //&&
                                             r.EmployeeID == empId
                                             && v.Department == department
                                         //&& gd.DepartmentCode == departmentCode
                                         //orderby g.ProjectNo descending
                                         select new
                                         {
                                             v.GenericStrength,
                                             v.DosageName,
                                             v.ProposalDate,
                                             PreparedBy = v.Username,
                                             GanttChartMstID = (int?)g.GanttChartMstID,
                                             g.ProjectNo,
                                             g.FacilityRequirement,
                                             g.NarcoticStatus,
                                             g.RmProcurement,
                                             g.Specification,
                                             g.TentativeLaunchingDate,
                                             g.Remarks,
                                             gd.ApprovalStatus,
                                             //gd.ApprovalDate
                                         }
                    ).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return AllGanttChartList;
            }
        }

        public bool InsertOrUpdateGanttChartMST(GanttChartMst ganttChartMStDb, string formName, string deptName)
        {
            //return false;
            bool isTrue = false;
            int userId = Convert.ToInt32(HttpContext.Current.Session["empID"]);

            IUMode = "I";
            using (PDMSEntities db = new PDMSEntities())
            {
                try
                {
                    if (ganttChartMStDb.GanttChartMstID == 0)
                    {
                        db.GanttChartMsts.Add(ganttChartMStDb);
                        db.SaveChanges();
                    }
                    else
                    {
                        IUMode = "U";
                        db.GanttChartMsts.Attach(ganttChartMStDb);

                        var entry = db.Entry(ganttChartMStDb);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.ProjectNo).IsModified = false;
                        entry.Property(e => e.NarcoticStatus).IsModified = true;
                        entry.Property(e => e.FacilityRequirement).IsModified = true;
                        entry.Property(e => e.RmProcurement).IsModified = true;
                        entry.Property(e => e.TentativeLaunchingDate).IsModified = true;
                        entry.Property(e => e.Specification).IsModified = true;
                        entry.Property(e => e.Remarks).IsModified = true;

                        db.SaveChanges();
                    }

                    MaxID = ganttChartMStDb.GanttChartMstID.ToString();
                    //MaxCode = mfrMstDb.MfrNo;
                    _adt.InsertAudit("frmGanttChartInitiate", "GanttChartMst", IUMode,
                        ganttChartMStDb.ProjectNo, ganttChartMStDb.GanttChartMstID);
                    isTrue = true;

                    var enteredBy = userId.ToString();
                    DateTime enteredate = DateTime.Now;
                    _adt.InsertActivityStatus(ganttChartMStDb.ProjectNo, "", formName, deptName, enteredate, enteredate, "Complete", enteredBy, ganttChartMStDb.GanttChartMstID);
                }
                catch (Exception ex)
                {
                    if (ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                    {
                        IUMode = "Unique";
                        isTrue = true;
                    }
                    else
                    {
                        isTrue = false;
                    }
                }
            }

            return isTrue;
        }

    }
}