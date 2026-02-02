using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.FD.DAO
{
    public class SendDtlSampleToRaFactoryDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var list = (from a in db.BatchTestResultMsts
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join c in db.EmpProjectMappings on a.ProjectNo equals c.ProjectNo
                            where !(from x in db.FDSendDtlSampleToRAFs select x.ProjectNo).Contains(a.ProjectNo)
                            && c.EmployeeID == empId
                            select new
                            {
                                a.ProjectNo,
                                b.GenericStrength,
                                b.DosageName,
                                b.Department
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }

        public bool InserData(FDSendDtlSampleToRAF data, string formName, string deptName)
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
                        data.SendBy = empID;
                        obj.FDSendDtlSampleToRAFs.Add(data);
                        obj.SaveChanges();
                        isTrue = true;
                        MaxID = data.DtlSampleSendID.ToString();
                        _adt.InsertAudit("frmSendDtlSampleToRaFactory", "SendDtlSampleToRaFactory", IUMode, data.ProjectNo, data.DtlSampleSendID);

                        var minDate = obj.FDSendDtlSampleToRAFs.Where(x => x.ProjectNo == data.ProjectNo).Min(s => s.DtlSampleSendDate);
                        var maxDate = obj.FDSendDtlSampleToRAFs.Where(x => x.ProjectNo == data.ProjectNo).Max(s => s.DtlSampleSendDate);

                        var status = "";

                        if (data.DtlSampleSendDate != null)
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }
                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, minDate, maxDate, status, empID, data.DtlSampleSendID);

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

        public bool UpdateData(FDSendDtlSampleToRAF data, string formName, string deptName)
        {
            string empID = HttpContext.Current.Session["empID"].ToString();
            bool isTrue = false;
            IUMode = "U";
            if (data != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.FDSendDtlSampleToRAFs.Attach(data);

                        var entry = db.Entry(data);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.DtlSampleSendDate).IsModified = true;
                        entry.Property(e => e.Remarks).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;
                        MaxID = data.DtlSampleSendID.ToString();

                        _adt.InsertAudit("frmSendDtlSampleToRaFactory", "SendDtlSampleToRaFactory", IUMode, data.ProjectNo, data.DtlSampleSendID);

                        var minDate = db.FDSendDtlSampleToRAFs.Where(x => x.ProjectNo == data.ProjectNo).Min(s => s.DtlSampleSendDate);
                        var maxDate = db.FDSendDtlSampleToRAFs.Where(x => x.ProjectNo == data.ProjectNo).Max(s => s.DtlSampleSendDate);

                        var status = "";

                        if (data.DtlSampleSendDate != null)
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }
                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, minDate, maxDate, status, empID, data.DtlSampleSendID);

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
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

            using (PDMSEntities db = new PDMSEntities())
            {
                var list = (from a in db.FDSendDtlSampleToRAFs
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join e in db.EmpProjectMappings on a.ProjectNo equals e.ProjectNo
                            where e.EmployeeID == empId
                            select new
                            {
                                a.ProjectNo,
                                b.GenericStrength,
                                b.DosageName,
                                a.DtlSampleSendDate,
                                a.SendBy,
                                a.Remarks,
                                a.DtlSampleSendID,
                                b.Department
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return list;
            }
        }

        public object GetProjectListForDTLStsRpt()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from a in db.FDSendDtlSampleToRAFs
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join u in db.ProjectApprovalMsts on b.ProjectNo equals u.ProjectNo
                            join cmp in db.CompanyInfoes on u.CompanyCode equals cmp.CompanyCode
                            join unt in db.CompUnitInfoes on u.CompUnitCode equals unt.CompUnitCode
                            join e in db.EmpProjectMappings on a.ProjectNo equals e.ProjectNo
                            where e.EmployeeID == empId
                            select new
                            {
                                a.ProjectNo,
                                b.GenericStrength,
                                cmp.CompanyCode,
                                cmp.CompanyName,
                                unt.CompUnitCode,
                                b.TherapeuticName,
                                unt.CompUnitName,
                                b.DosageName,
                                b.Department,
                                a.DtlSampleSendDate,
                                a.SendBy,
                                a.Remarks,
                                a.DtlSampleSendID
                            }).ToList();

                return list;
            }
        }

        public object GetDTLSampleStatusRpt(string projNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var lst = db.VW_RPT_DTLSampleApprovalStatus.Where(x => x.ProjectNo == projNo).ToList();
                return lst;
            }
        }
    }
}