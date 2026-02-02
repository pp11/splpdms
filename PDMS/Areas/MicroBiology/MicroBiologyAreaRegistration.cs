using System.Web.Mvc;

namespace PDMS.Areas.MicroBiology
{
    public class MicroBiologyAreaRegistration : AreaRegistration
    {
        public override string AreaName
        {
            get
            {
                return "MicroBiology";
            }
        }

        public override void RegisterArea(AreaRegistrationContext context)
        {
            context.MapRoute(
                "MicroBiology_default",
                "MicroBiology/{controller}/{action}/{id}",
                new { action = "Index", id = UrlParameter.Optional }
            );
        }
    }
}