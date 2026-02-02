using System.Web.Mvc;

namespace PDMS.Areas.TSD
{
    public class TSDAreaRegistration : AreaRegistration
    {
        public override string AreaName
        {
            get
            {
                return "TSD";
            }
        }

        public override void RegisterArea(AreaRegistrationContext context)
        {
            context.MapRoute(
                "TSD_default",
                "TSD/{controller}/{action}/{id}",
                new { action = "Index", id = UrlParameter.Optional }
            );
        }
    }
}