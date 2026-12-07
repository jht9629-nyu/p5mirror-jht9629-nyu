cd "/Users/jht2/Documents/projects/2026/p5mirror-jht9629-nyu/downloads/../p5projects"
#
echo unzip 1 "2026-wk13-clock-draw copy-5ODVhuTmy"
rm -rf "./2026-wk13-clock-draw copy-5ODVhuTmy"
mkdir "./2026-wk13-clock-draw copy-5ODVhuTmy"
pushd "./2026-wk13-clock-draw copy-5ODVhuTmy" > /dev/null
unzip -q "../../downloads/zips/2026-wk13-clock-draw copy-5ODVhuTmy"
popd > /dev/null
#
echo unzip 2 "Final copy-Aw9yteNgV"
rm -rf "./Final copy-Aw9yteNgV"
mkdir "./Final copy-Aw9yteNgV"
pushd "./Final copy-Aw9yteNgV" > /dev/null
unzip -q "../../downloads/zips/Final copy-Aw9yteNgV"
popd > /dev/null
#
echo unzip 3 "CORS bug demo-EY7PtpKAG"
rm -rf "./CORS bug demo-EY7PtpKAG"
mkdir "./CORS bug demo-EY7PtpKAG"
pushd "./CORS bug demo-EY7PtpKAG" > /dev/null
unzip -q "../../downloads/zips/CORS bug demo-EY7PtpKAG"
popd > /dev/null
#
echo unzip 4 "ICM Week 1 Assignment - Self Portrait copy-bxKaEtXBv"
rm -rf "./ICM Week 1 Assignment - Self Portrait copy-bxKaEtXBv"
mkdir "./ICM Week 1 Assignment - Self Portrait copy-bxKaEtXBv"
pushd "./ICM Week 1 Assignment - Self Portrait copy-bxKaEtXBv" > /dev/null
unzip -q "../../downloads/zips/ICM Week 1 Assignment - Self Portrait copy-bxKaEtXBv"
popd > /dev/null

cd ..
# remove redundant p5.js p5.sound.min.js ml5.min.js
rm -f p5projects/*/p5.* p5projects/*/ml5.min.js
# sync last_updatedAt.txt
cd downloads/json
if [ -e pending_updatedAt.txt ]; then
  rm -f last_updatedAt.txt
  mv pending_updatedAt.txt last_updatedAt.txt
fi