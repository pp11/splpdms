using Microsoft.Ajax.Utilities;
using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Data.Entity;
using System.Globalization;
using System.Linq;
using System.Web;

namespace PDMS.Areas.PMD.DAO
{
    public class LaunchingStatusDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProposalList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from a in db.VW_ProductProposal
                            where !(from b in db.ProductLaunchingStatus
                                    select b.ProposalNo).Contains(a.ProposalNo) && a.Department== "PMD"// exclude already saved
                            select new
                            {
                                a.ProposalNo,
                                a.GenericStrength,
                                a.DosageName,
                                a.TherapeuticName
                            })
                            .Distinct()
                            .OrderByDescending(x => x.ProposalNo)
                            .ToList();

                return list;
            }
        }


        public bool InsertData(ProductLaunchingStatu data, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";

            string empID = HttpContext.Current.Session["empID"].ToString();

            if (data != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        obj.ProductLaunchingStatus.Add(data);
                        obj.SaveChanges();
                        isTrue = true;
                        MaxID = data.LaunchingStatusID.ToString();
                        _adt.InsertAudit("frmLaunchingStatus", "LaunchingStauts", IUMode, data.ProposalNo, data.LaunchingStatusID);
                        var enteredBy = empID;
                        _adt.InsertActivityStatus(data.ProposalNo, "", formName, deptName, data.LaunchingStatusDate, data.LaunchingStatusDate, "Complete", enteredBy, data.LaunchingStatusID);

                        return isTrue;
                    }
                    catch (Exception ex)
                    {
                        if (ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                        {
                            IUMode = "Unique";
                            return true;
                        }
                    }
                }
            }
            return isTrue;
        }

        public bool UpdateData(ProductLaunchingStatu data, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "U";
            string empID = HttpContext.Current.Session["empID"].ToString();
            if (data != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.ProductLaunchingStatus.Attach(data);
                        var entry = db.Entry(data);
                        entry.State = EntityState.Modified;
                        entry.Property(e => e.LaunchingStatus).IsModified = true;
                        entry.Property(e => e.LaunchingStatusDate).IsModified = true;
                        entry.Property(e => e.Remarks).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;

                        _adt.InsertAudit("frmLaunchingStatus", "LaunchingStatus", IUMode, data.ProposalNo, data.LaunchingStatusID);

                        var enteredBy = empID;
                        _adt.InsertActivityStatus(data.ProposalNo, "", formName, deptName, data.LaunchingStatusDate, data.LaunchingStatusDate, "Complete", enteredBy, data.LaunchingStatusID);

                        return isTrue;
                    }
                    catch (Exception ex)
                    {
                        if (ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                        {
                            IUMode = "Unique";
                            return true;
                        }
                    }
                }
            }
            return isTrue;
        }

        public object SearchData()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var list = (from a in db.VW_RPT_DateWiseLncingStatusDtl
                            //join b in db.VW_ProductProposal on a.ProposalNo equals b.ProjectNo
                            //join e in db.EmpProjectMappings on a.ProjectNo equals e.ProjectNo
                            //where e.EmployeeID == empId
                            select new
                            {
                                a.ProposalNo,
                                a.GenericStrength,
                                a.DosageName,
                                a.TherapeuticName,
                                a.LaunchingStatus,
                                a.LaunchingStatusDate,
                                a.Remarks,
                                a.LaunchingStatusID
                            }).Distinct().ToList().OrderByDescending(x => x.ProposalNo);

                return list;
            }
        }

        public object DateWiseLauncingProductDetails(string FromDate, string ToDate, string Department)
        {
            DateTime fromDate = DateTime.ParseExact(FromDate, "d/M/yyyy", CultureInfo.InvariantCulture);
            DateTime toDate = DateTime.ParseExact(ToDate, "d/M/yyyy", CultureInfo.InvariantCulture);
            toDate = toDate.AddHours(23).AddMinutes(59).AddSeconds(59);
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
            using (PDMSEntities db = new PDMSEntities())
            {
                var pList = (from vr in db.VW_RPT_DateWiseLncingStatusDtl
                             join e in db.EmpProposalMappings on vr.ProposalNo equals e.ProposalNo
                             where (vr.LaunchingStatusDate >= fromDate && vr.LaunchingStatusDate <= toDate
                             && e.EmployeeID == empId)
                             select new
                             {
                                 vr.LaunchingStatusID,
                                 vr.ProposalNo,
                                 vr.LaunchingStatus,
                                 vr.LaunchingStatusDate,
                                 vr.Remarks,
                                 vr.GenericStrength,
                                 vr.TherapeuticName,
                                 vr.DosageName
                             }).Distinct().ToList().OrderBy(x => x.ProposalNo);
                return pList;
            }
        }

        public object PendingProLaunchForReport()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var pList = (from vr in db.VW_RPT_PendingProLaunch
                                 //where vr.ProjectNo == projNo
                             select new
                             {
                                 vr.ProjectNo,
                                 vr.GenericStrength,
                                 vr.DosageName,
                                 vr.TherapeuticName,
                                 vr.CompanyName,
                                 vr.Department,
                                 vr.CompUnitName
                                 //vr.QAControlNo,
                                 //vr.ItemName,
                                 //vr.ItemTypeName,
                                 //vr.AnalysisDuration,
                                 //vr.QAShareDate,
                                 //vr.ResultShareDate,
                                 //vr.ApprovalStatus,
                                 //vr.CheckedStatus,
                                 //vr.QAResult
                             }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return pList;
            }
        }
    }
}