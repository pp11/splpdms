using Microsoft.Ajax.Utilities;
using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Web;

namespace PDMS.Areas.IMD.DAO
{
    public class GanttChartDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        private readonly CommonMailer _mailer = new CommonMailer();

        public object GetProjectList()
        {
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
            string departmentCode = HttpContext.Current.Session["DepartmentCode"].ToString();

            if (departmentCode == "0002")   // Selecting for TSD
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    var AllProjectList = (from g in db.GanttChartMsts
                                          join v in db.VW_ProductProposal on g.ProjectNo equals v.ProjectNo
                                          join r in db.EmpProjectMappings on v.ProjectNo equals r.ProjectNo
                                          where !(from u in db.GanttChartApprovalDtls
                                                  where u.DepartmentCode == departmentCode
                                                  select u.GanttChartID).Contains(g.GanttChartMstID)
                                                && !(from gd in db.GanttChartDtls
                                                     where gd.DepartmentCode == departmentCode
                                                     select gd.GanttChartMstID).Contains(g.GanttChartMstID)
                                                && r.EmployeeID == empId
                                          orderby g.ProjectNo descending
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
                                              g.Remarks
                                          }
                        ).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                    return AllProjectList;
                }
            }

            if (departmentCode == "0003")   // Selecting for FD
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    var AllProjectList = (from g in db.GanttChartMsts
                                          join v in db.VW_ProductProposal on g.ProjectNo equals v.ProjectNo
                                          join r in db.EmpProjectMappings on v.ProjectNo equals r.ProjectNo
                                          where !(from gd in db.GanttChartDtls
                                                  where gd.DepartmentCode == departmentCode
                                                  select gd.GanttChartMstID).Contains(g.GanttChartMstID)
                                                && (from u in db.GanttChartApprovalDtls
                                                    where u.DepartmentCode == "0002"
                                                    select u.GanttChartID).Contains(g.GanttChartMstID)

                                                && r.EmployeeID == empId
                                          orderby g.ProjectNo descending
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
                                              g.Remarks
                                          }
                        ).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                    return AllProjectList;
                }
            }

            if (departmentCode == "0001")   // Selecting for PMD
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    var AllProjectList = (from g in db.GanttChartMsts
                                          join v in db.VW_ProductProposal on g.ProjectNo equals v.ProjectNo
                                          join r in db.EmpProjectMappings on v.ProjectNo equals r.ProjectNo
                                          where !(from gd in db.GanttChartDtls
                                                  where gd.DepartmentCode == departmentCode
                                                  select gd.GanttChartMstID).Contains(g.GanttChartMstID)
                                                && (from u in db.GanttChartApprovalDtls
                                                    where u.DepartmentCode == "0003"
                                                    select u.GanttChartID).Contains(g.GanttChartMstID)
                                                && r.EmployeeID == empId

                                          orderby g.ProjectNo descending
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
                                              g.Remarks
                                          }
                        ).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                    return AllProjectList;
                }

            }
            return "";
        }

        public object GetGanttChartList()
        {
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
            string departmentCode = HttpContext.Current.Session["DepartmentCode"].ToString();
            using (PDMSEntities db = new PDMSEntities())
            {
                var allGanttChartList = (from g in db.GanttChartMsts
                                         join ga in db.GanttChartDtls on g.GanttChartMstID equals ga.GanttChartMstID
                                         join v in db.VW_ProductProposal on g.ProjectNo equals v.ProjectNo
                                         join r in db.EmpProjectMappings on v.ProjectNo equals r.ProjectNo
                                         join gd in db.GanttChartApprovalDtls on g.GanttChartMstID equals gd.GanttChartID into granttAppr
                                         from gd in granttAppr.DefaultIfEmpty()
                                         where
                                             r.EmployeeID == empId
                                             && ga.DepartmentCode == departmentCode
                                         select new
                                         {
                                             //t.ProposalNo,
                                             //t.ProjectNo,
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
                                             gd.ApprovalStatus
                                             //gd.ApprovalDate
                                         }
                    ).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return allGanttChartList;
            }
        }

        public object GetActivityListByMstID(string ganttChartMstId)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int intGanttChartMstId = Convert.ToInt32(ganttChartMstId);
                string departmentCode = HttpContext.Current.Session["DepartmentCode"].ToString();
                var allActivityList = (from gd in db.GanttChartDtls
                                       join a in db.ActivityTaskMappings on gd.ActivityID equals a.ActivityID
                                       where gd.DepartmentCode == a.DepartmentCode && gd.ActivityTaskID == a.ActivityTaskID &&
                                             gd.GanttChartMstID == intGanttChartMstId && gd.DepartmentCode == departmentCode
                                       select new
                                       {
                                           gd.ActivityID,
                                           a.ActivityName,
                                           gd.ActivityTaskID,
                                           a.TaskName,
                                           gd.EndDate,
                                           gd.EnteredDate,
                                           gd.StartDate,
                                           gd.Remarks
                                       }
                    ).Distinct().ToList();
                return allActivityList;
            }
        }

        public bool InsertOrUpdateGanttChartMST(GanttChartMst ganttChartMStDb, List<GanttChartDtl> activityWiseTaskDb,
            string formName, string deptName)
        {

            string status = "";
            int userId = Convert.ToInt32(HttpContext.Current.Session["empID"]);
            string departmentCode = HttpContext.Current.Session["DepartmentCode"].ToString();
            IUMode = "I";
            try
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    var x = (from y in obj.GanttChartDtls
                             where y.GanttChartMstID == ganttChartMStDb.GanttChartMstID && y.DepartmentCode == departmentCode
                             select y).ToList();
                    if (x.Count > 0)
                    {
                        obj.GanttChartDtls.RemoveRange(x);
                        obj.SaveChanges();
                    }

                    if (activityWiseTaskDb != null)
                    {
                        foreach (var documents in activityWiseTaskDb)
                        {
                            documents.DepartmentCode = departmentCode;
                            documents.GanttChartMstID = ganttChartMStDb.GanttChartMstID;
                            if (string.IsNullOrEmpty(documents.EnteredDate))
                            {
                                documents.EnteredDate = DateTime.Today.ToString("dd/MM/yyyy");
                            }

                            obj.GanttChartDtls.Add(documents);
                            obj.SaveChanges();
                        }
                    }

                    MaxCode = departmentCode;

                    var minDate = obj.GanttChartDtls.Where(a => a.GanttChartMstID == ganttChartMStDb.GanttChartMstID)
                        .Min(s => s.EnteredDate);
                    var maxDate = obj.GanttChartDtls.Where(a => a.GanttChartMstID == ganttChartMStDb.GanttChartMstID)
                        .Max(s => s.EnteredDate);

                    var taskCount = (from a in obj.ActivityTaskMappings select a.TaskName).Count();

                    var ganttChartTask = (from a in obj.GanttChartDtls
                                          join b in obj.GanttChartMsts on a.GanttChartMstID equals b.GanttChartMstID
                                          join c in obj.ActivityTaskMappings on a.ActivityTaskID equals c.ActivityTaskID
                                          where a.ActivityID == c.ActivityID
                                                && b.ProjectNo == ganttChartMStDb.ProjectNo
                                          select c.TaskName).Distinct().Count();

                    if (taskCount > ganttChartTask)
                    {
                        status = "Incomplete";
                    }
                    else
                    {
                        status = "Complete";
                    }

                    var enteredBy = userId.ToString();

                    NotifyMail(ganttChartMStDb.ProjectNo);

                    DateTime startDate = DateTime.ParseExact(minDate, "dd/MM/yyyy", CultureInfo.InvariantCulture);
                    DateTime endDate = DateTime.ParseExact(maxDate, "dd/MM/yyyy", CultureInfo.InvariantCulture);
                    // DateTime? endDate   = Convert.ToDateTime(maxDate);
                    _adt.InsertActivityStatus(ganttChartMStDb.ProjectNo, "", formName, deptName, startDate, endDate,
                        status, enteredBy, ganttChartTask);


                }
            }
            catch (Exception ex)
            {
                string s = ex.Message.ToString();
                return false;
            }

            return true;
        }

        public object GetProjectForReport()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var AllGanttChartList = (from g in db.GanttChartMsts
                                         join v in db.VW_ProductProposal on g.ProjectNo equals v.ProjectNo
                                         join pa in db.ProjectApprovalMsts on v.ProjectNo equals pa.ProjectNo
                                         join co in db.CompanyInfoes on pa.CompanyCode equals co.CompanyCode
                                         join cu in db.CompUnitInfoes on pa.CompUnitCode equals cu.CompUnitCode
                                         where v.DepartmentCode == "0020"
                                         select new
                                         {
                                             v.GenericStrength,
                                             v.DosageName,
                                             v.TherapeuticName,
                                             g.ProjectNo,
                                             co.CompanyName,
                                             cu.CompUnitName

                                         }
                    ).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return AllGanttChartList;
            }
        }

        public object GanttChartForReport(string projNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                string departmentCode = HttpContext.Current.Session["DepartmentCode"].ToString();
                var AllActivityList = (from g in db.GanttChartMsts
                                       join gd in db.GanttChartDtls on g.GanttChartMstID equals gd.GanttChartMstID
                                       join a in db.ActivityTaskMappings on gd.ActivityID equals a.ActivityID
                                       join v in db.VW_ProductProposal on g.ProjectNo equals v.ProjectNo
                                       join pa in db.ProjectApprovalMsts on v.ProjectNo equals pa.ProjectNo
                                       join co in db.CompanyInfoes on pa.CompanyCode equals co.CompanyCode
                                       join cu in db.CompUnitInfoes on pa.CompUnitCode equals cu.CompUnitCode
                                       join ga in db.GanttChartApprovalDtls on g.GanttChartMstID equals ga.GanttChartID into granttAppr
                                       from ga in granttAppr.DefaultIfEmpty()
                                       where gd.DepartmentCode == a.DepartmentCode && gd.ActivityTaskID == a.ActivityTaskID &&
                                             g.ProjectNo == projNo
                                       select new
                                       {
                                           v.GenericStrength,
                                           v.DosageName,
                                           v.TherapeuticName,
                                           g.ProjectNo,
                                           co.CompanyName,
                                           cu.CompUnitName,
                                           gd.ActivityID,
                                           a.ActivityName,
                                           gd.ActivityTaskID,
                                           a.TaskName,
                                           gd.EndDate,
                                           gd.EnteredDate,
                                           gd.StartDate,
                                           gd.Remarks,
                                           ga.ApprovalStatus
                                       }
                    ).Distinct().ToList().OrderBy(x => DateTime.ParseExact(x.StartDate, "dd/MM/yyyy", CultureInfo.InvariantCulture));
                return AllActivityList;
            }
        }

        private void NotifyMail(string propNo)
        {
            string subject = "Gantt Chart: Need Your Approval";
            string body = "Dear Sir," +
                          Environment.NewLine +
                          Environment.NewLine +
                          "A new Gantt Chart waiting for your approval. Project No: " + propNo + " .Please check into the system for more details." +
                          Environment.NewLine +
                          Environment.NewLine +
                          "Regards," +
                          Environment.NewLine +
                          Environment.NewLine +
                          "PDMS Team" +
                          Environment.NewLine +
                          Environment.NewLine +
                          "Note: This is an automated e-mail. Do not reply.";

            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var emp = (from t in db.EmployeeInfoes
                           where (from x in db.EmployeeInfoes
                                  where x.EmployeeID == empId
                                  select x.LM_Code).Contains(t.EmployeeCode)
                           select t).FirstOrDefault();


                if (emp != null)
                {
                    string email = emp.Email;
                    _mailer.SendMail(email, subject, body);
                }
            }
        }
    }
}