using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.PMD.DAO
{
    public class GanttChartApprovalDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        private readonly CommonMailer _cmn = new CommonMailer();

        private string _status = "";
        private string _approvalStatus = "";

        public object GetProjectList(string department)
        {
            string departmentCode = HttpContext.Current.Session["DepartmentCode"].ToString();

            if (departmentCode == "0002") // FOR TSD
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                    var allProjectList = (from g in db.GanttChartMsts
                                          join v in db.VW_ProductProposal on g.ProjectNo equals v.ProjectNo
                                          join r in db.EmpProjectMappings on g.ProjectNo equals r.ProjectNo
                                          where (from gntDt in db.GanttChartDtls
                                                 where gntDt.DepartmentCode == "0002"
                                                 select gntDt.GanttChartMstID).Contains(g.GanttChartMstID)
                                                &&
                                                !(from ga in db.GanttChartApprovalDtls
                                                  where ga.EmployeeID == empId && ga.DepartmentCode == departmentCode
                                                  select ga.GanttChartID).Contains(g.GanttChartMstID)
                                                && r.EmployeeID == empId
                                                && v.Department == department
                                          orderby g.ProjectNo descending
                                          select new
                                          {
                                              v.GenericStrength,
                                              v.DosageName,
                                              v.ProposalDate,
                                              PreparedBy = v.Username,
                                              GanttChartMstID = (int?)g.GanttChartMstID,
                                              g.ProjectNo,
                                              g.Remarks
                                          }
                        ).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                    return allProjectList;
                }
            }

            if (departmentCode == "0003") // FOR FD
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                    var allProjectList = (from g in db.GanttChartMsts
                                          join v in db.VW_ProductProposal on g.ProjectNo equals v.ProjectNo
                                          join r in db.EmpProjectMappings on g.ProjectNo equals r.ProjectNo
                                          where (from gntDt in db.GanttChartDtls
                                                 where gntDt.DepartmentCode == "0003"
                                                 select gntDt.GanttChartMstID).Contains(g.GanttChartMstID)
                                                &&
                                                (from ga in db.GanttChartApprovalDtls
                                                 where ga.DepartmentCode == "0002"
                                                 select ga.GanttChartID).Contains(g.GanttChartMstID)
                                                &&
                                                !(from ga in db.GanttChartApprovalDtls
                                                  where ga.EmployeeID == empId && ga.DepartmentCode == departmentCode
                                                  select ga.GanttChartID).Contains(g.GanttChartMstID)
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
                                              g.Remarks
                                          }
                        ).Distinct().ToList().OrderByDescending(x => x.ProjectNo); ;
                    return allProjectList;
                }
            }

            if (departmentCode == "0001") // FOR PMD
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                    var allProjectList = (from g in db.GanttChartMsts
                                          join v in db.VW_ProductProposal on g.ProjectNo equals v.ProjectNo
                                          join r in db.EmpProjectMappings on g.ProjectNo equals r.ProjectNo
                                          where
                                          (from gntDt in db.GanttChartDtls
                                           where gntDt.DepartmentCode == "0001"
                                           select gntDt.GanttChartMstID).Contains(g.GanttChartMstID)
                                              &&
                                          (from ga in db.GanttChartApprovalDtls
                                           where ga.DepartmentCode == "0003"
                                           select ga.GanttChartID).Contains(g.GanttChartMstID)
                                          &&

                                              !(from ga in db.GanttChartApprovalDtls
                                                where ga.EmployeeID == empId && ga.DepartmentCode == departmentCode
                                                select ga.GanttChartID).Contains(g.GanttChartMstID)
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
                                              g.Remarks
                                          }
                        ).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                    return allProjectList;
                }
            }
            return "";
        }

        public object GetGanttChartApprovalList(string department)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                string departmentCode = HttpContext.Current.Session["DepartmentCode"].ToString();

                var allGanttChartList = (from g in db.GanttChartMsts
                                         join v in db.VW_ProductProposal on g.ProjectNo equals v.ProjectNo
                                         join gd in db.GanttChartApprovalDtls on g.GanttChartMstID equals gd.GanttChartID
                                         join r in db.EmpProjectMappings on g.ProjectNo equals r.ProjectNo
                                         join f in db.FDInformProjectItemMsts on g.ProjectNo equals f.ProjectNo into fdInforrmGrp
                                         from f in fdInforrmGrp.DefaultIfEmpty()
                                         where
                                               r.EmployeeID == empId
                                               && v.Department == department
                                               && gd.EmployeeID == empId && gd.DepartmentCode == departmentCode
                                         orderby g.ProjectNo descending
                                         select new
                                         {
                                             v.GenericStrength,
                                             v.DosageName,
                                             v.ProposalDate,
                                             PreparedBy = v.Username,
                                             GanttChartMstID = (int?)g.GanttChartMstID,
                                             GanttChartApprovalID = (int?)gd.GanttChartApprovalID,
                                             g.ProjectNo,
                                             g.Remarks,
                                             gd.Comments,
                                             InformProjectItemMstID = (int?)f.InformProjectItemMstID,
                                             gd.ApprovalStatus,
                                             gd.ApprovalDate
                                         }
                    ).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return allGanttChartList;
            }
        }

        public bool InsertOrUpdateGanttChartApprovalMST(GanttChartApprovalDtl ganttChartApprovalDtlDb, string ProjectNo, string formName, string deptName)
        {
            IUMode = "I";
            try
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    int userId = Convert.ToInt32(HttpContext.Current.Session["empID"]);
                    ganttChartApprovalDtlDb.EmployeeID = userId;
                    ganttChartApprovalDtlDb.DepartmentCode = HttpContext.Current.Session["DepartmentCode"].ToString();

                    var existingFrmSpclRoles = db.FrmSpclRoles.FirstOrDefault(f => f.DepartmentCode == ganttChartApprovalDtlDb.DepartmentCode);
                    if (existingFrmSpclRoles != null)
                    {
                        ganttChartApprovalDtlDb.AssignRole = existingFrmSpclRoles.RoleName;
                        ganttChartApprovalDtlDb.SlNo = existingFrmSpclRoles.SlNo;
                        ganttChartApprovalDtlDb.ApprovalDate = DateTime.Today;

                        if (ganttChartApprovalDtlDb.GanttChartApprovalID == 0)
                        {
                            db.GanttChartApprovalDtls.Add(ganttChartApprovalDtlDb);
                        }
                        else
                        {
                            var entry = db.Entry(ganttChartApprovalDtlDb);

                            entry.State = EntityState.Modified;
                            entry.Property(e => e.ApprovalStatus).IsModified = true;
                            entry.Property(e => e.Comments).IsModified = true;
                        }

                        db.SaveChanges();
                        _adt.InsertAudit("frmGanttChartApproval", "GanttChartApprovalDtl", IUMode, ProjectNo, userId);

                        if (ganttChartApprovalDtlDb.DepartmentCode == "0002") // Mail to FD
                        {
                            NotifyMail(ProjectNo, "0003");
                        }
                        if (ganttChartApprovalDtlDb.DepartmentCode == "0003") // Mail to PMD
                        {
                            NotifyMail(ProjectNo, "0001");
                        }


                        MaxID = ganttChartApprovalDtlDb.GanttChartApprovalID.ToString();

                        var projectList = (from a in db.GanttChartApprovalDtls
                                           join b in db.GanttChartMsts on a.GanttChartID equals b.GanttChartMstID
                                           join d in db.DepartmentInfoes on a.DepartmentCode equals d.DepartmentCode
                                           where b.ProjectNo == ProjectNo && a.ApprovalStatus == "Approved"
                                           select new
                                           {
                                               a.EmployeeID,
                                               d.ShortName
                                           }).ToList().Distinct();

                        if (projectList.Any())
                        {
                            foreach (var item in projectList)
                            {
                                if (_status == "")
                                {
                                    _status = item.ShortName;
                                }
                                else
                                {
                                    _status = _status + ',' + item.ShortName;
                                }
                            }
                            _approvalStatus = "Approved by" + " " + _status;
                        }
                        else
                        {
                            _approvalStatus = "Not Approved";
                        }

                        var enteredBy = userId.ToString();
                        var enteredDate = DateTime.Now;

                        _adt.InsertActivityStatus(ProjectNo, "", formName, deptName, enteredDate, enteredDate, _approvalStatus, enteredBy, ganttChartApprovalDtlDb.GanttChartApprovalID);

                        return true;
                    }
                    return false;
                }
            }
            catch (Exception)
            {
                return false;
            }
        }


        public void NotifyMail(string prjNm, string deptCod)
        {

            string subject = "Gantt Chart: Need Your Input ";
            string body = "Dear Sir," +
                          Environment.NewLine +
                          Environment.NewLine +
                          "A new Gantt Chart waiting for your Input. Project No: " + prjNm + " .Please check into the system for more details." +
                          Environment.NewLine +
                          Environment.NewLine +
                          "Regards," +
                          Environment.NewLine +
                          Environment.NewLine +
                          "PDMS Team" +
                          Environment.NewLine +
                          Environment.NewLine +
                          "Note: This is an automated e-mail. Do not reply.";


            using (PDMSEntities obj = new PDMSEntities())
            {
                var chk = (from t in obj.EmpProjectMappings
                           where t.ProjectNo == prjNm && t.DepartmentCode == deptCod
                           select t);

                var prjdtl = (from t in obj.VW_ProductInfo
                              where t.ProjectNo == prjNm
                              select t).FirstOrDefault();

                foreach (var dtl in chk)
                {

                    var emp = obj.EmployeeInfoes.Where(x => x.EmployeeID == dtl.EmployeeID).Select(x => x).FirstOrDefault();

                    _cmn.SendMail(emp.Email, subject,
                        body + Environment.NewLine
                                    + Environment.NewLine + Environment.NewLine + "Project No: " + prjNm
                                    + Environment.NewLine + Environment.NewLine + "Generic & Strength: " +
                                    prjdtl.GenericStrength
                                    + Environment.NewLine + Environment.NewLine + "Raised by: " +
                                    prjdtl.EmployeeName
                                    + Environment.NewLine + Environment.NewLine + "Mail Raised From: Gantt Chart Approval");
                }
            }
        }
    }
}