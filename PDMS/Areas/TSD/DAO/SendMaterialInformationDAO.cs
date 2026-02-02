using CrystalDecisions.ReportAppServer.DataDefModel;
using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;
using System.Xml.Linq;

namespace PDMS.Areas.TSD.DAO
{
    public class SendMaterialInformationDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        private readonly CommonMailer _mailer = new CommonMailer();

        public object GetProposalList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var proposals = (from p in db.ProposalMsts
                                 select new
                                 {
                                     p.ProposalNo,
                                     p.ProposalDate,
                                     //p.ProjectNo
                                 }).ToList();
                return proposals;
            }
        }

        public object GetEmployeeList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var employees = (from e in db.EmployeeInfoes
                                 join ds in db.DesignationInfoes on e.DesignationCode equals ds.DesignationCode
                                 join dpt in db.DepartmentInfoes on e.DepartmentCode equals dpt.DepartmentCode into empGroup
                                 from rt in empGroup.DefaultIfEmpty()
                                 orderby e.EmployeeName
                                 select new
                                 {
                                     e.EmployeeID,
                                     e.EmployeeName,
                                     e.Email,
                                     ds.DesignationName,
                                     rt.DepartmentName
                                 }).ToList();
                return employees;
            }
        }

        public object GetDepartmentList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var employees = (from e in db.DepartmentInfoes
                                 orderby e.DepartmentName
                                 select new
                                 {
                                     e.DepartmentID,
                                     e.DepartmentName,
                                     e.DepartmentCode
                                 }).ToList();
                return employees;
            }
        }

        public object GetAllProposals()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var proposals = (from p in db.ProposalMsts
                                 orderby p.ProposalNo
                                 select new
                                 {
                                     p.ProposalNo,
                                     p.ProposalDate
                                 })
                               .ToList();
                return proposals;
            }
        }

        public object GetProposalDetails(string proposalNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var proposal = (from p in db.ProposalMsts
                                where p.ProposalNo == proposalNo
                                select new
                                {
                                    p.ProposalNo,
                                    p.ProposalDate,
                                    p.GenericStrength,
                                    p.Indication,
                                    p.Reference
                                })
                              .FirstOrDefault();
                return proposal;
            }
        }

        public bool InsertOrUpdateSendMaterial(FrmTdsMaterialSending mst, string formName, string deptName)
        {
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

            using (PDMSEntities db = new PDMSEntities())
            {
                try
                {
                    var empInfo = db.EmployeeInfoes.FirstOrDefault(e => e.EmployeeID == empId);
                    string empName = empInfo != null ? empInfo.EmployeeName : "Unknown";
                    mst.TsdAassigned = empId.ToString();
                    mst.TsdAassignedName = empName;
                    mst.EntryDate = DateTime.Now.Date;
                    if (mst.Id == 0)
                    {
                        IUMode = "I";
                        db.FrmTdsMaterialSendings.Add(mst);
                        db.SaveChanges();
                        MaxID = mst.Id.ToString();
                    }
                    else
                    {
                        IUMode = "U";

                        db.FrmTdsMaterialSendings.Attach(mst);

                        var entry = db.Entry(mst);
                        entry.State = EntityState.Modified;
                        entry.Property(e => e.Remarks).IsModified = true;

                        db.SaveChanges();

                        MaxID = mst.Id.ToString();
                    }
                    NotifyMail(empInfo.Email, mst.ProposalNo, mst);
                    return true;
                }
                catch (Exception ex)
                {
                    ex.ToString();
                    return false;
                }
            }
        }


        public object GetTSDSendMaterialInfo(DateTime? startDate, DateTime? endDate)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var query = from p in db.FrmTdsMaterialSendings
                            select new
                            {
                                Id = (int?)p.Id,
                                p.MaterialType,
                                p.MaterialName,
                                p.ItemCode,
                                p.ProjectType,
                                p.Plant,
                                p.ManufacturerName,
                                p.RequisitionDate,
                                p.MaterialRequestedBy,
                                p.RequisitionNo,
                                p.SupplierName,
                                p.LocalAgent,
                                p.BatchNo,
                                p.Quantity,
                                p.ProcurementType,
                                p.PoNumber,
                                p.PoDate,
                                p.PurposeOfMaterial,
                                p.Remarks,
                                p.ProjectName,
                                p.ProposalNo,
                                p.ProductName,
                                p.Email,
                                p.Department,
                                p.MaterialReceiverName,
                                p.AnnualRequirement,
                                p.Price,
                                p.Moq,
                                p.LeadTime,
                                p.StorageCondition,
                                p.PackingMode,
                                p.SiteAddress,
                                p.MaterialTypeName,
                                p.ProjectTypeName,
                                p.TsdAassignedName,
                                p.EntryDate,
                                p.ProposalDate,
                                p.GenericStrength,
                                p.Indication,
                                p.Reference,
                                p.Currency
                            };

                if (startDate.HasValue)
                {
                    query = query.Where(p => p.EntryDate >= startDate);
                }

                if (endDate.HasValue)
                {
                    query = query.Where(p => p.EntryDate <= endDate);
                }

                var TSDSendMaterialInfoes = query.Distinct().ToList().OrderByDescending(x => x.ItemCode);
                return TSDSendMaterialInfoes;
            }
        }

        private void NotifyMail(string email, string ProposalNo, FrmTdsMaterialSending model)
        {
            string subject = "Material sending information from TSD";
            string body = "Dear Sir," +
                Environment.NewLine +
                Environment.NewLine +
                "Project Type: " + ProposalNo +
                Environment.NewLine +
                "Material Type: " + model.MaterialType +
                Environment.NewLine +
                "Material Name: " + model.MaterialName +
                Environment.NewLine +
                "Manufacturer name: " + model.ManufacturerName +
                Environment.NewLine +
                "Sender Name: " + model.TsdAassignedName +

                Environment.NewLine +
                Environment.NewLine +
                "Please check into the system for more details." +
                Environment.NewLine +
                Environment.NewLine +
                "Regards," +
                Environment.NewLine +
                "PDMS Team" +
                Environment.NewLine +
                Environment.NewLine +
                "Note: This is an automated e - mail.Do not reply.";

            _mailer.SendMail(email, subject, body);
        }
    }
}